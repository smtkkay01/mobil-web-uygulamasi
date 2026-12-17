#!/usr/bin/env python3
"""
Kadro Pusula — KPSS Ortaöğretim (P94) Otomatik Canlı İlan Toplayıcı
Kaynaklar:
  1. Kariyer Kapısı RSS (https://kariyerkapisi.gov.tr/RSS)
  2. Memurlar.net Kamu İlanları (https://ilan.memurlar.net/ — iso-8859-9)
  3. ÖSYM Resmi Duyurular (https://www.osym.gov.tr/TR,8797/duyurular.html)

Özellikler:
  - Akademik (öğretim üyesi/elemanı), yönetmelik, bilişim personeli, mühendis, psikolog,
    müfettiş/uzman yardımcısı ve İŞKUR şehir özeti gürültülerini otomatik eler.
  - Kariyer Kapısı ve Memurlar.net arasında kurum/içerik eşleşmesiyle çift ilanları tekilleştirir
    ve son başvuru tarihi/kontenjan bilgilerini birleştirir.
  - Yalnızca kesin "son başvuru" tarihlerini son tarih olarak alır; ilan yayın tarihini son tarih sanmaz.
  - Opsiyonel Telegram, ntfy.sh (ücretsiz mobil push) ve SMTP e-posta bildirimi gönderir.

Kullanım:
  python scraper.py              # Canlı kaynakları tarar ve ilanlar.json dosyasını günceller
  python scraper.py --dry-run    # Dosyayı değiştirmeden sonucu ekrana basar
  python scraper.py --no-detail  # Detay sayfalarına inmeden hızlı tarama yapar
"""

from __future__ import annotations

import argparse
import hashlib
import html as html_lib
import json
import os
import re
import smtplib
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from email.message import EmailMessage
from email.utils import parsedate_to_datetime
from pathlib import Path
from typing import Any
from urllib.parse import urljoin, urlparse

import requests
from bs4 import BeautifulSoup

TR_TZ = timezone(timedelta(hours=3))
DATA_FILE = Path(__file__).parent / "ilanlar.json"
SOURCE_ERRORS: list[str] = []

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/131.0.0.0 Safari/537.36 KadroPusula/3.0"
    ),
    "Accept-Language": "tr-TR,tr;q=0.9,en;q=0.5",
}

TURKISH_CITIES = [
    "Adana", "Adıyaman", "Afyonkarahisar", "Ağrı", "Aksaray", "Amasya", "Ankara",
    "Antalya", "Ardahan", "Artvin", "Aydın", "Balıkesir", "Bartın", "Batman",
    "Bayburt", "Bilecik", "Bingöl", "Bitlis", "Bolu", "Burdur", "Bursa",
    "Çanakkale", "Çankırı", "Çorum", "Denizli", "Diyarbakır", "Düzce", "Edirne",
    "Elazığ", "Erzincan", "Erzurum", "Eskişehir", "Gaziantep", "Giresun",
    "Gümüşhane", "Hakkari", "Hatay", "Iğdır", "Isparta", "İstanbul", "İzmir",
    "Kahramanmaraş", "Karabük", "Karaman", "Kars", "Kastamonu", "Kayseri",
    "Kırıkkale", "Kırklareli", "Kırşehir", "Kilis", "Kocaeli", "Konya",
    "Kütahya", "Malatya", "Manisa", "Mardin", "Mersin", "Muğla", "Muş",
    "Nevşehir", "Niğde", "Ordu", "Osmaniye", "Rize", "Sakarya", "Samsun",
    "Siirt", "Sinop", "Sivas", "Şanlıurfa", "Şırnak", "Tekirdağ", "Tokat",
    "Trabzon", "Tunceli", "Uşak", "Van", "Yalova", "Yozgat", "Zonguldak",
]

INSTITUTION_CITY_HINTS = {
    "selçuk üniversitesi": "Konya",
    "munzur üniversitesi": "Tunceli",
    "alanya": "Antalya",
    "marmara üniversitesi": "İstanbul",
    "cerrahpaşa": "İstanbul",
    "kadıköy": "İstanbul",
    "beykoz": "İstanbul",
    "atatürk üniversitesi": "Erzurum",
    "gazi üniversitesi": "Ankara",
    "hacettepe": "Ankara",
    "orta doğu teknik": "Ankara",
    "ahi evran": "Kırşehir",
    "artuklu": "Mardin",
    "onsekiz mart": "Çanakkale",
    "safranbolu": "Karabük",
    "emirdağ": "Afyonkarahisar",
    "bozköy": "Niğde",
    "abant izzet baysal": "Bolu",
    "pamukkale": "Denizli",
    "ege üniversitesi": "İzmir",
    "dokuz eylül": "İzmir",
    "uludağ": "Bursa",
    "çukurova": "Adana",
    "akdeniz üniversitesi": "Antalya",
    "erciyes": "Kayseri",
    "fırat üniversitesi": "Elazığ",
    "inönü üniversitesi": "Malatya",
    "karadeniz teknik": "Trabzon",
    "ondokuz mayıs": "Samsun",
    "sakarya üniversitesi": "Sakarya",
    "trakya üniversitesi": "Edirne",
    "anadolu üniversitesi": "Eskişehir",
    "osmangazi": "Eskişehir",
}

MONTHS_TR = {
    "ocak": 1, "şubat": 2, "mart": 3, "nisan": 4, "mayıs": 5, "haziran": 6,
    "temmuz": 7, "ağustos": 8, "eylül": 9, "ekim": 10, "kasım": 11, "aralık": 12,
}

EXCLUDE_KEYWORDS = (
    "öğretim üyesi", "öğretim elemanı", "öğretim görevlisi", "akademik personel",
    "profesör", "doçent", "doktor öğretim",
    "araştırma görevlisi", "yönetmelik", "tebliğ", "bilişim personeli",
    "vergi müfettiş", "müfettiş yardımcısı", "muhasebat kontrolör", "kontrolör",
    "uzman personel", "uzman yardımcısı", "denetçi yardımcısı", "kaymakam",
    "hakim aday", "savcı aday", "bilgisayar mühendisi", "yazılım mühendisi",
    "elektrik mühendisi", "inşaat mühendisi", "makine mühendisi", "psikolog",
    "avukat", "tabip", "uzman tabip", "diş hekimi", "eczacı", "veteriner hekim",
    "yurt dışına gönderilecek", "proje bazlı", "kalkınma ajansı",
)

ORTAOGRETIM_HINTS = (
    "ortaöğretim", "ortaogretim", "lise", "p94", "kpss-p94", "2001", "dengi okul"
)

KEEP_UPPER = {
    "KPSS", "ÖSYM", "AİS", "İŞKUR", "4/B", "4-B", "4B", "VKHİ", "KYK", "SGK",
    "EÜAŞ", "DHMİ", "TİKA", "HSK", "KGM", "OGM", "DKMP", "NDK", "GSB", "MEB",
    "İBB", "OSB", "ÖGG", "SRC", "P94", "T.C.",
}
LOWER_WORDS = {"ve", "ile", "veya", "için", "de", "da", "e", "a"}


def tr_lower(text: str) -> str:
    return text.replace("I", "ı").replace("İ", "i").lower()


def tr_title_word(word: str, is_first: bool = False) -> str:
    if not word:
        return word
    if "-" in word and not re.fullmatch(r"(?:4-B|KPSS-\d{4}/\d|\d{4}-\d)", word, re.IGNORECASE):
        parts = word.split("-")
        return "-".join(tr_title_word(p, is_first=(is_first and idx == 0)) for idx, p in enumerate(parts))
    stripped = word.strip("()[].,;:-/")
    upper_check = stripped.replace("i", "İ").replace("ı", "I").upper()
    if upper_check in KEEP_UPPER or re.fullmatch(r"(?:20\d{2}|4/?B|KPSS-\d{4}/\d)", upper_check):
        return word.replace(stripped, upper_check)
    low = tr_lower(word)
    if not is_first and low in LOWER_WORDS:
        return low
    chars = list(low)
    for idx, ch in enumerate(chars):
        if ch.isalpha():
            chars[idx] = "İ" if ch == "i" else ("I" if ch == "ı" else ch.upper())
            break
    return "".join(chars)


def smart_turkish_title(text: str, force: bool = False) -> str:
    cleaned = " ".join(text.split()).strip()
    if not cleaned:
        return cleaned
    alpha = [c for c in cleaned if c.isalpha()]
    upper_ratio = (sum(1 for c in alpha if c.isupper()) / len(alpha)) if alpha else 0
    if not force and upper_ratio < 0.65:
        return cleaned
    words = cleaned.split(" ")
    return " ".join(tr_title_word(w, idx == 0) for idx, w in enumerate(words))


def make_id(prefix: str, key: str) -> str:
    return f"{prefix}-{hashlib.sha1(key.encode('utf-8')).hexdigest()[:14]}"


def is_http_url(value: str) -> bool:
    parsed = urlparse(value)
    return parsed.scheme in {"http", "https"} and bool(parsed.netloc) and not parsed.username and not parsed.password


def normalize_for_dedup(text: str) -> str:
    low = tr_lower(text)
    low = re.sub(r"\brektörlüğü(?:’nden|'nden|nden)?\b", "", low)
    low = re.sub(r"\bgenel müdürlüğü\b", "", low)
    low = re.sub(r"\bbaşkanlığı\b", "", low)
    low = re.sub(r"[^a-zçğıöşü0-9\s]", " ", low)
    return " ".join(low.split())


def is_excluded(title: str, detail_text: str = "") -> bool:
    low_title = tr_lower(title)
    if any(kw in low_title for kw in EXCLUDE_KEYWORDS):
        return True
    combined_short = tr_lower(f"{title} {detail_text[:280]}")
    if ("ön lisans mezunu" in combined_short or "lisans mezunu" in combined_short) and not any(
        h in tr_lower(f"{title} {detail_text}") for h in ORTAOGRETIM_HINTS
    ):
        return True
    return False


def is_relevant_headline(title: str) -> bool:
    low = tr_lower(title)
    return any(
        kw in low
        for kw in (
            "personel", "memur", "işçi", "alım", "kpss", "sözleşmeli",
            "zabıta", "itfaiye", "hizmetli", "güvenlik", "şoför", "destek",
            "yerleştirme", "tercih", "vkhi",
        )
    )


def is_osym_placement_notice(title: str) -> bool:
    low = tr_lower(title)
    if "kpss" not in low or "tercih" not in low or "ekpss" in low:
        return False
    return not any(term in low for term in ("sonuç", "cevap anahtarı", "cevap kağıdı", "branş bazında"))


def extract_city(text: str) -> str:
    low = tr_lower(text)
    for hint, city in INSTITUTION_CITY_HINTS.items():
        if hint in low:
            return city
    for city in TURKISH_CITIES:
        if re.search(rf"\b{re.escape(tr_lower(city))}\b", low):
            return city
    return "Türkiye Geneli"


def parse_single_date(raw: str) -> str | None:
    m = re.search(r"(\d{1,2})[./-](\d{1,2})[./-](202\d)", raw)
    if m:
        d, mo, y = int(m.group(1)), int(m.group(2)), int(m.group(3))
        try:
            return datetime(y, mo, d).strftime("%Y-%m-%d")
        except ValueError:
            pass
    m2 = re.search(
        r"(\d{1,2})\s+(ocak|şubat|mart|nisan|mayıs|haziran|temmuz|ağustos|eylül|ekim|kasım|aralık)\s+(202\d)",
        tr_lower(raw),
    )
    if m2:
        d, mo, y = int(m2.group(1)), MONTHS_TR[m2.group(2)], int(m2.group(3))
        try:
            return datetime(y, mo, d).strftime("%Y-%m-%d")
        except ValueError:
            pass
    return None


def extract_deadline_iso(text: str) -> str | None:
    """Yalnızca açıkça son başvuru / bitiş bağlamındaki tarihi yakalar; yayın tarihini son tarih sanmaz."""
    low = tr_lower(text)
    patterns = [
        r"son\s+başvuru(?:\s+tarihi)?\s*[:\-]?\s*([^\n.;]{4,30})",
        r"başvuru(?:lar)?\s+bitiş(?:\s+tarihi)?\s*[:\-]?\s*([^\n.;]{4,30})",
        r"([^\n.;]{4,28})\s+tarihine\s+kadar",
        r"\d{1,2}\s*[-–]\s*(\d{1,2}\s+(?:ocak|şubat|mart|nisan|mayıs|haziran|temmuz|ağustos|eylül|ekim|kasım|aralık)\s+202\d)",
        r"\d{1,2}[./]\d{1,2}[./]202\d\s*[-–]\s*(\d{1,2}[./]\d{1,2}[./]202\d)",
    ]
    for pat in patterns:
        m = re.search(pat, low)
        if m:
            dt = parse_single_date(m.group(1))
            if dt:
                return dt
    return None


def extract_quota(text: str) -> int | None:
    patterns = [
        r"\b(\d{1,4})\s*(?:adet|kişi|sözleşmeli|personel|memur|işçi|kadro|zabıta|itfaiye|güvenlik|destek|vkhi|şoför|hizmetli)\b",
        r"-\s*(\d{1,4})\s*adet\b",
    ]
    low = tr_lower(text)
    for pat in patterns:
        m = re.search(pat, low)
        if m:
            val = int(m.group(1))
            if 1 <= val <= 50000 and val not in (2024, 2025, 2026, 2027, 2001):
                return val
    return None


def extract_min_score(text: str) -> float | None:
    low = tr_lower(text)
    m = re.search(r"(?:en az|asgari|taban)[^\d]{0,22}(\d{2}(?:[.,]\d{1,2})?)\s*puan", low)
    if not m:
        m = re.search(r"p94[^\d]{0,25}(\d{2}(?:[.,]\d{1,2})?)", low)
    if m:
        val = float(m.group(1).replace(",", "."))
        if 50.0 <= val <= 100.0:
            return val
    return None


def extract_codes(text: str) -> list[str]:
    found = sorted(set(re.findall(r"\b(20\d{2}|21\d{2}|62\d{2}|65\d{2}|72\d{2}|73\d{2})\b", text)))
    return [c for c in found if c not in {"2024", "2025", "2026", "2027", "2028"}]


def detect_interview(text: str) -> bool | None:
    low = tr_lower(text)
    if any(k in low for k in ("mülakatsız", "sözlü sınav yapılmaksızın", "yazılı veya sözlü sınav yapılmaksızın", "merkezi yerleştirme")):
        return False
    if any(k in low for k in ("sözlü sınav", "mülakat", "uygulamalı sınav", "giriş sınavı", "yazılı sınav")):
        return True
    return None


def detect_channel(text: str, url: str) -> str:
    host = (urlparse(url).hostname or "").lower()
    if host == "kariyerkapisi.gov.tr" or host.endswith(".kariyerkapisi.gov.tr"):
        return "Kariyer Kapısı"
    if host == "osym.gov.tr" or host.endswith(".osym.gov.tr"):
        return "ÖSYM AİS"
    if host == "iskur.gov.tr" or host.endswith(".iskur.gov.tr"):
        return "İŞKUR"
    if host == "ilan.memurlar.net" or host.endswith(".memurlar.net"):
        return "Belirtilmemiş"

    low = tr_lower(f"{text} {url}")
    if "kariyerkapisi" in low or "kariyer kapısı" in low:
        return "Kariyer Kapısı"
    if "osym.gov.tr" in low or "ösym" in low or "merkezi yerleştirme" in low:
        return "ÖSYM AİS"
    if "iskur.gov.tr" in low or "işkur" in low:
        return "İŞKUR"
    return "Kurum Sitesi"


def detect_institution_type(institution: str) -> str:
    low = tr_lower(institution)
    if "bakanlığ" in low or "bakanlik" in low:
        return "Bakanlık"
    if "belediye" in low:
        return "Belediye"
    if "üniversite" in low or "universite" in low:
        return "Üniversite"
    if "organize sanayi" in low or "osb" in low:
        return "Organize Sanayi"
    return "Kamu Kurumu"


def detect_recruitment_type(text: str, channel: str) -> str:
    low = tr_lower(text)
    if channel == "ÖSYM AİS" or "merkezi yerleştirme" in low or "kpss-202" in low:
        return "merkezi"
    if channel == "İŞKUR" or "sürekli işçi" in low or "daimi işçi" in low:
        return "isci"
    return "sozlesmeli"


def detect_certificates(text: str) -> list[str]:
    low = tr_lower(text)
    certs = []
    if any(k in low for k in ("özel güvenlik", "ögg", "5188", "güvenlik görevlisi")):
        certs.append("ÖGG Kartı")
    if "6225" in low or "bilgisayar işletmeni sertifika" in low:
        certs.append("6225 Bilgisayar Sertifikası")
    return certs


def detect_license(text: str) -> str | None:
    m = re.search(r"\b(CE|DE|BE|A2|A1|B|C|D)\s+sınıfı\s+(?:sürücü|ehliyet)", text, re.IGNORECASE)
    return m.group(1).upper() if m else None


def split_kariyer_title(raw_title: str) -> tuple[str, str]:
    """Kariyer Kapısı 'KURUM - İLAN BAŞLIĞI' biçimini temiz kurum ve pozisyon olarak ayırır."""
    cleaned = " ".join(html_lib.unescape(raw_title).split()).strip()
    parts = [p.strip() for p in re.split(r"\s+-\s+", cleaned) if p.strip()]
    if len(parts) >= 2:
        institution = parts[0]
        rest = " - ".join(parts[1:])
        norm_inst = tr_lower(institution)
        if tr_lower(rest).startswith(norm_inst):
            rest = rest[len(institution):].lstrip(" -’'ndenNDEN")
        # Sonda yazım hataları (ALIMII -> ALIMI) ve gereksiz boşluklar
        rest = re.sub(r"ALIMII\b", "ALIMI", rest, flags=re.IGNORECASE)
        rest = re.sub(r"\s+/\s*Sözleşmeli Personel İlanlar$", "", rest, flags=re.IGNORECASE)
        rest = re.sub(r"\s+\)", ")", rest)
        if not rest:
            rest = "Sözleşmeli Personel Alım İlanı"
        return smart_turkish_title(institution), smart_turkish_title(rest)
    return smart_turkish_title(cleaned), "Sözleşmeli Personel Alım İlanı"


def clean_memurlar_anchor(raw_text: str) -> tuple[str, str, str]:
    """Memurlar.net başlıklarındaki saat ön ekini ve tekrarlanan cümleleri temizler."""
    text = " ".join(html_lib.unescape(raw_text).split()).strip()
    text = re.sub(r"^\d{1,2}:\d{2}\s+", "", text)
    m_dup = re.match(r"^(.{18,120}?)\s+\1\b(.*)$", text, re.IGNORECASE)
    if m_dup:
        text = f"{m_dup.group(1)}{m_dup.group(2)}".strip()

    first_sentence = re.split(r"\.\s+", text, maxsplit=1)[0].strip()
    # İlk "alacak" ifadesinden sonra noktasız ikinci cümle başlıyorsa kırp
    m_alacak = re.match(r"^(.+?\balacak)\b\s+.+$", first_sentence, flags=re.IGNORECASE)
    if m_alacak:
        first_sentence = m_alacak.group(1).strip()
    m_split = re.match(r"^(.+?)\s+(\d{1,4}\s+.+)$", first_sentence)
    if m_split:
        institution = m_split.group(1).strip(" ,:-")
        position = m_split.group(2).strip()
    else:
        institution = re.sub(r"\s+(?:alacak|alımı|alım ilanı).*$", "", first_sentence, flags=re.IGNORECASE).strip()
        position = first_sentence
    position = re.sub(r"\s+alacak\.?$", " Alımı", position, flags=re.IGNORECASE)
    return smart_turkish_title(institution, force=True), smart_turkish_title(position, force=True), text


def build_record(
    source_prefix: str,
    url: str,
    institution: str,
    position: str,
    summary: str,
    detail_text: str,
    published_at: str,
    channel_override: str | None = None,
) -> dict[str, Any]:
    combined = f"{institution} {position} {summary} {detail_text}"
    channel = channel_override or detect_channel(combined, url)
    deadline = extract_deadline_iso(combined)
    codes = extract_codes(combined)
    min_score = extract_min_score(combined)
    has_interview = detect_interview(combined)

    ortaogretim_verified = any(h in tr_lower(combined) for h in ORTAOGRETIM_HINTS)
    needs_detail_check = not ortaogretim_verified or (min_score is None and not codes)
    source_host = (urlparse(url).hostname or "").lower()
    is_aggregator = source_host == "ilan.memurlar.net" or source_host.endswith(".memurlar.net")

    return {
        "id": make_id(source_prefix, url),
        "education_level": "ortaogretim" if ortaogretim_verified else "belirsiz",
        "score_type": "P94" if ortaogretim_verified else None,
        "institution": institution,
        "institution_type": detect_institution_type(institution),
        "position": position[:120],
        "city": extract_city(combined),
        "quota": extract_quota(f"{position} {summary}"),
        "minimum_score": min_score,
        "previous_cutoff": None,
        "qualification_codes": codes,
        "recruitment_type": detect_recruitment_type(combined, channel),
        "has_interview": has_interview,
        "application_channel": channel,
        "age_min": 18 if re.search(r"\b18\s+yaş", tr_lower(combined)) else None,
        "age_max": 35 if "35 yaş" in tr_lower(combined) else (30 if "30 yaş" in tr_lower(combined) else None),
        "license_requirement": detect_license(combined),
        "gender_requirement": None,
        "required_certificates": detect_certificates(combined),
        "published_at": published_at,
        "application_deadline": deadline,
        "official_url": None if is_aggregator else url,
        "source_url": url if is_aggregator else None,
        "source_label": "Memurlar.net" if is_aggregator else None,
        "secondary_url": None,
        "needs_detail_check": needs_detail_check,
        "ortaogretim_verified": ortaogretim_verified,
        "summary": summary[:260],
        "full_requirements": (
            detail_text[:1500]
            if detail_text
            else "Bu ilan canlı kaynaktan özet olarak alınmıştır. Kesin mezuniyet (Ortaöğretim/P94), taban puan ve nitelik kodu şartlarını resmi ilan bağlantısından kontrol ediniz."
        ),
        "required_documents": [
            "KPSS P94 Sonuç Belgesi",
            "Lise Diploması / e-Devlet Mezuniyet Belgesi",
            "T.C. Kimlik Kartı",
        ],
    }


def scrape_kariyer_kapisi_rss() -> list[dict[str, Any]]:
    """Kariyer Kapısı resmi RSS akışını (https://kariyerkapisi.gov.tr/RSS) çeker."""
    url = "https://kariyerkapisi.gov.tr/RSS"
    items: list[dict[str, Any]] = []
    today_iso = datetime.now(TR_TZ).strftime("%Y-%m-%d")
    try:
        resp = requests.get(url, headers=HEADERS, timeout=20)
        resp.raise_for_status()
        root = ET.fromstring(resp.content)
        for node in root.findall(".//item"):
            raw_title = (node.findtext("title") or "").strip()
            link = urljoin(url, (node.findtext("link") or node.findtext("guid") or "").strip())
            desc = " ".join(BeautifulSoup(node.findtext("description") or "", "html.parser").get_text(" ").split())
            pub_raw = (node.findtext("pubDate") or "").strip()

            if not raw_title or not is_http_url(link) or not is_relevant_headline(raw_title):
                continue
            if is_excluded(raw_title, desc):
                continue

            pub_iso = today_iso
            if pub_raw:
                try:
                    pub_iso = min(parsedate_to_datetime(pub_raw).strftime("%Y-%m-%d"), today_iso)
                except Exception:
                    pass

            institution, position = split_kariyer_title(raw_title)
            rec = build_record(
                source_prefix="kk",
                url=link,
                institution=institution,
                position=position,
                summary=desc or f"{institution} — {position}",
                detail_text=desc,
                published_at=pub_iso,
            )
            items.append(rec)
    except Exception as exc:
        SOURCE_ERRORS.append(f"Kariyer Kapısı RSS: {exc}")
        print(f"[UYARI] Kariyer Kapısı RSS başarısız: {exc}")
    return items


def scrape_memurlar_net(fetch_details: bool = True) -> list[dict[str, Any]]:
    """Memurlar.net kamu ilanlarını iso-8859-9 karakter setiyle çeker ve detay sayfalarını doğrular."""
    url = "https://ilan.memurlar.net/"
    items: list[dict[str, Any]] = []
    today_iso = datetime.now(TR_TZ).strftime("%Y-%m-%d")
    try:
        resp = requests.get(url, headers=HEADERS, timeout=20)
        resp.raise_for_status()
        html_text = resp.content.decode("iso-8859-9", errors="replace")
        soup = BeautifulSoup(html_text, "html.parser")

        seen: set[str] = set()
        for a in soup.select("a[href]"):
            href = urljoin(url, a["href"])
            if not is_http_url(href) or not re.search(r"ilan\.memurlar\.net/ilan/\d+/", href):
                continue
            if href in seen:
                continue
            raw_text = " ".join(a.get_text(" ", strip=True).split())
            if len(raw_text) < 12 or not is_relevant_headline(raw_text):
                continue
            seen.add(href)

            institution, position, cleaned_summary = clean_memurlar_anchor(raw_text)
            if is_excluded(cleaned_summary):
                continue

            detail_text = ""
            if fetch_details:
                try:
                    d_resp = requests.get(href, headers=HEADERS, timeout=12)
                    if d_resp.ok:
                        d_html = d_resp.content.decode("iso-8859-9", errors="replace")
                        d_soup = BeautifulSoup(d_html, "html.parser")
                        article = d_soup.select_one("article, .Detail, .Content, main") or d_soup
                        detail_text = " ".join(article.get_text(" ", strip=True).split())[:3500]
                except Exception:
                    pass

            if detail_text and is_excluded(cleaned_summary, detail_text):
                continue
            if detail_text and not any(h in tr_lower(detail_text) for h in ORTAOGRETIM_HINTS):
                continue

            rec = build_record(
                source_prefix="mn",
                url=href,
                institution=institution,
                position=position,
                summary=cleaned_summary,
                detail_text=detail_text,
                published_at=today_iso,
            )
            items.append(rec)
            if len(items) >= 35:
                break
    except Exception as exc:
        SOURCE_ERRORS.append(f"Memurlar.net: {exc}")
        print(f"[UYARI] Memurlar.net taraması başarısız: {exc}")
    return items


def scrape_osym() -> list[dict[str, Any]]:
    """ÖSYM ana duyurularından KPSS Ortaöğretim / Merkezi Yerleştirme duyurularını çeker."""
    url = "https://www.osym.gov.tr/Duyurular/Index"
    items: list[dict[str, Any]] = []
    seen_cycles: set[str] = set()
    today_iso = datetime.now(TR_TZ).strftime("%Y-%m-%d")
    try:
        resp = requests.get(url, headers=HEADERS, timeout=20)
        resp.raise_for_status()
        soup = BeautifulSoup(resp.text, "html.parser")
        for a in soup.select("a[href]"):
            title = " ".join(a.get_text(" ", strip=True).split())
            low = tr_lower(title)
            if len(title) < 14 or not is_osym_placement_notice(title):
                continue
            cycle = re.search(r"kpss[\s-]*(20\d{2})\s*[/.-]\s*(\d+)", low)
            cycle_key = f"{cycle.group(1)}/{cycle.group(2)}" if cycle else normalize_for_dedup(title)
            if cycle_key in seen_cycles:
                continue
            seen_cycles.add(cycle_key)
            href = urljoin(url, a["href"])
            if not is_http_url(href):
                continue
            detail_resp = requests.get(href, headers=HEADERS, timeout=20)
            detail_resp.raise_for_status()
            detail_text = " ".join(BeautifulSoup(detail_resp.text, "html.parser").get_text(" ").split())
            verified = any(h in tr_lower(f"{title} {detail_text}") for h in ORTAOGRETIM_HINTS)
            rec = build_record(
                source_prefix="osym",
                url=href,
                institution="ÖSYM Merkezi Yerleştirme",
                position=title,
                summary=title,
                detail_text=detail_text,
                published_at=parse_single_date(title) or today_iso,
                channel_override="ÖSYM AİS",
            )
            rec["city"] = "Türkiye Geneli"
            rec["ortaogretim_verified"] = verified
            rec["education_level"] = "ortaogretim" if verified else "belirsiz"
            rec["score_type"] = "P94" if verified else None
            rec["needs_detail_check"] = not verified or rec["needs_detail_check"]
            if rec["application_deadline"] is None and rec["published_at"] < today_iso:
                continue
            items.append(rec)
            if len(items) >= 5:
                break
    except Exception as exc:
        SOURCE_ERRORS.append(f"ÖSYM: {exc}")
        print(f"[UYARI] ÖSYM taraması başarısız: {exc}")
    return items


def deduplicate_and_merge(records: list[dict[str, Any]], today_iso: str | None = None) -> list[dict[str, Any]]:
    """Kariyer Kapısı ve Memurlar.net'te aynı anda çıkan ilanları birleştirip zenginleştirir."""
    merged: list[dict[str, Any]] = []
    index_by_key: dict[str, int] = {}

    priority = {"ÖSYM AİS": 0, "Kariyer Kapısı": 1, "İŞKUR": 2, "Kurum Sitesi": 3, "Belirtilmemiş": 4}
    ordered = sorted(records, key=lambda r: priority.get(r["application_channel"], 9))

    today = today_iso or datetime.now(TR_TZ).strftime("%Y-%m-%d")

    for rec in ordered:
        if rec["application_deadline"] and rec["application_deadline"] < today:
            continue

        inst_key = normalize_for_dedup(rec["institution"])
        position_key = normalize_for_dedup(rec["position"])
        dedup_key = inst_key if len(inst_key) >= 9 else f"{inst_key}|{position_key[:25]}"

        matched_idx = None
        for existing_key, idx in index_by_key.items():
            existing = merged[idx]
            if existing["recruitment_type"] != rec["recruitment_type"]:
                continue
            same_inst = (
                dedup_key == existing_key
                or (len(inst_key) >= 9 and (inst_key in existing_key or existing_key in inst_key))
            )
            if not same_inst:
                continue
            # İki farklı alımsa (ör. aynı kurumun 40 kişilik ve 128 kişilik iki ayrı ilanı) birleştirme
            if existing.get("quota") and rec.get("quota") and existing["quota"] != rec["quota"]:
                continue
            matched_idx = idx
            break

        if matched_idx is not None:
            base = merged[matched_idx]
            if not base["application_deadline"] and rec["application_deadline"]:
                base["application_deadline"] = rec["application_deadline"]
            if not base["quota"] and rec["quota"]:
                base["quota"] = rec["quota"]
            if base["city"] == "Türkiye Geneli" and rec["city"] != "Türkiye Geneli":
                base["city"] = rec["city"]
            if base["minimum_score"] is None and rec["minimum_score"] is not None:
                base["minimum_score"] = rec["minimum_score"]
            if not base["qualification_codes"] and rec["qualification_codes"]:
                base["qualification_codes"] = rec["qualification_codes"]
            if base["has_interview"] is None and rec["has_interview"] is not None:
                base["has_interview"] = rec["has_interview"]
            if rec["required_certificates"]:
                base["required_certificates"] = sorted(set(base["required_certificates"] + rec["required_certificates"]))
            if rec["ortaogretim_verified"]:
                base["ortaogretim_verified"] = True
                base["education_level"] = "ortaogretim"
                base["score_type"] = "P94"
            base["needs_detail_check"] = not base["ortaogretim_verified"] or (
                base["minimum_score"] is None and not base["qualification_codes"]
            )
            if not base.get("official_url") and rec.get("official_url"):
                base["official_url"] = rec["official_url"]
                base["application_channel"] = rec["application_channel"]
            base_source = base.get("source_url") or base.get("official_url")
            rec_source = rec.get("source_url") or rec.get("official_url")
            if rec_source and rec_source != base_source and not base.get("secondary_url"):
                base["secondary_url"] = rec_source
        else:
            index_by_key[dedup_key] = len(merged)
            merged.append(rec)

    return merged


def send_telegram_notification(new_items: list[dict[str, Any]]) -> None:
    token = os.getenv("TELEGRAM_BOT_TOKEN")
    chat_id = os.getenv("TELEGRAM_CHAT_ID")
    if not token or not chat_id or not new_items:
        return
    lines = ["*Kadro Pusula — Yeni KPSS Ortaöğretim İlanları*\n"]
    for item in new_items[:10]:
        link = item.get("official_url") or item.get("source_url") or ""
        lines.append(f"• {item['institution']} — {item['position']} ({item['city']})\n  {link}")
    try:
        response = requests.post(
            f"https://api.telegram.org/bot{token}/sendMessage",
            json={"chat_id": chat_id, "text": "\n".join(lines), "parse_mode": "Markdown"},
            timeout=15,
        )
        response.raise_for_status()
    except Exception as exc:
        print(f"[UYARI] Telegram bildirimi gönderilemedi: {exc}")


def send_ntfy_notification(new_items: list[dict[str, Any]]) -> None:
    topic = os.getenv("NTFY_TOPIC")
    if not topic or not new_items:
        return
    body = "\n".join(f"- {i['institution']}: {i['position']} ({i['city']})" for i in new_items[:6])
    try:
        response = requests.post(
            f"https://ntfy.sh/{topic}",
            data=body.encode("utf-8"),
            headers={"Title": f"Kadro Pusula: {len(new_items)} yeni ilan"},
            timeout=15,
        )
        response.raise_for_status()
    except Exception as exc:
        print(f"[UYARI] ntfy bildirimi gönderilemedi: {exc}")


def send_email_alert(new_items: list[dict[str, Any]]) -> None:
    host = os.getenv("SMTP_HOST")
    user = os.getenv("SMTP_USER")
    password = os.getenv("SMTP_PASS")
    recipient = os.getenv("ALERT_EMAIL")
    if not all([host, user, password, recipient]) or not new_items:
        return
    msg = EmailMessage()
    msg["Subject"] = f"Kadro Pusula: {len(new_items)} yeni KPSS Ortaöğretim ilanı"
    msg["From"] = user
    msg["To"] = recipient
    msg.set_content("\n\n".join(
        f"{i['institution']} — {i['position']} ({i['city']})\nBağlantı: {i.get('official_url') or i.get('source_url') or 'Kaynak bağlantısı yok'}"
        for i in new_items
    ))
    try:
        with smtplib.SMTP(host, int(os.getenv("SMTP_PORT", "587")), timeout=20) as server:
            server.starttls()
            server.login(user, password)
            server.send_message(msg)
    except Exception as exc:
        print(f"[UYARI] E-posta gönderilemedi: {exc}")


def main() -> None:
    parser = argparse.ArgumentParser(description="Kadro Pusula canlı ilan toplayıcı")
    parser.add_argument("--dry-run", action="store_true", help="ilanlar.json dosyasını değiştirmeden test et")
    parser.add_argument("--no-detail", action="store_true", help="Memurlar.net detay sayfalarına inmeden hızlı tara")
    args = parser.parse_args()

    existing_listings: list[dict[str, Any]] = []
    existing_ids: set[str] = set()
    if DATA_FILE.exists():
        try:
            old_data = json.loads(DATA_FILE.read_text(encoding="utf-8"))
            existing_listings = [item for item in old_data.get("listings", []) if isinstance(item, dict) and "id" in item]
            existing_ids = {item["id"] for item in existing_listings}
        except (OSError, json.JSONDecodeError) as exc:
            print(f"[UYARI] Mevcut ilanlar.json okunamadı; yeni kayıt bildirimi karşılaştırılamadı: {exc}")

    SOURCE_ERRORS.clear()
    osym_items = scrape_osym()
    kk_items = scrape_kariyer_kapisi_rss()
    mn_items = scrape_memurlar_net(fetch_details=not args.no_detail)

    # 3 kaynağın tamamı çöktüyse mevcut veriye dokunma
    if len(SOURCE_ERRORS) >= 3:
        print("[UYARI] Tüm kaynaklar başarısız oldu; mevcut ilanlar.json korundu.")
        if not args.dry_run:
            raise SystemExit(1)
        return

    # Kısmi kaynak hatasında yalnızca o kaynağın eski geçerli kayıtlarını koru
    preserved: list[dict[str, Any]] = []
    failed_prefixes: set[str] = set()
    for err in SOURCE_ERRORS:
        if err.startswith("ÖSYM:"):
            failed_prefixes.add("osym-")
        elif err.startswith("Kariyer Kapısı"):
            failed_prefixes.add("kk-")
        elif err.startswith("Memurlar.net:"):
            failed_prefixes.add("mn-")
    if failed_prefixes and existing_listings:
        preserved = [item for item in existing_listings if any(str(item.get("id", "")).startswith(p) for p in failed_prefixes)]
        print(f"[BİLGİ] Kısmi kaynak hatası nedeniyle {len(preserved)} önceki kayıt korundu ({', '.join(SOURCE_ERRORS)}).")

    raw = osym_items + kk_items + mn_items + preserved
    listings = deduplicate_and_merge(raw)
    print(f"[BİLGİ] Ham kayıt: {len(raw)} -> Temiz & tekil ilan: {len(listings)}")

    if not listings:
        print("[BİLGİ] Canlı kaynaklardan uygun kayıt alınamadı; mevcut ilanlar.json korundu.")
        return

    new_items = [item for item in listings if item["id"] not in existing_ids]
    print(f"[BİLGİ] Yeni eklenen ilan: {len(new_items)}")

    if args.dry_run:
        for item in listings[:15]:
            print(f"  - [{item['application_channel']}] {item['institution']} | {item['position']} | {item['city']} | Kontenjan:{item['quota']} | Son:{item['application_deadline']}")
        return

    output = {
        "updated_at": datetime.now(TR_TZ).isoformat(timespec="seconds"),
        "is_sample": False,
        "source_note": "Kariyer Kapısı RSS, Memurlar.net ve ÖSYM canlı akışından derlenmiştir. P94 şartı özet metinde geçmeyen ilanlar ayrıca işaretlenir.",
        "listings": listings,
    }
    temporary_file = DATA_FILE.with_suffix(".json.tmp")
    temporary_file.write_text(json.dumps(output, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    temporary_file.replace(DATA_FILE)
    print(f"[TAMAM] {DATA_FILE.name} güncellendi ({len(listings)} ilan).")

    if new_items:
        send_telegram_notification(new_items)
        send_ntfy_notification(new_items)
        send_email_alert(new_items)


if __name__ == "__main__":
    main()
