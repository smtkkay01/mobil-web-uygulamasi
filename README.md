# Kadro Pusula — KPSS Ortaöğretim (P94)

**Kadro Pusula**, KPSS Ortaöğretim (P94) kamu alımlarını kural tabanlı (yapay zekasız, 0 TL maliyetli) eşleştirme ve kişisel başvuru panosuyla takip eden mobil öncelikli PWA uygulamasıdır.

## Hızlı Önizleme (Kod Yazmadan)
1. **En kolay yol (Netlify Drop):** `app.netlify.com/drop` sayfasını açın ve `kadro-pusula` klasörünü sürükleyip bırakın. 10 saniyede telefonunuzda da açabileceğiniz HTTPS linki oluşur.
2. **Bilgisayarda yerel önizleme:** Klasörde terminali açıp şunu çalıştırın:
   ```bash
   python -m http.server 8765
   ```
   Tarayıcıda `http://127.0.0.1:8765` adresine gidin. (Yerel geliştirme adresinde Service Worker önbelleği otomatik devre dışı bırakılır.)

## Canlı İlanları Güncelleme
```bash
pip install -r requirements.txt
python scraper.py --dry-run   # Dosyayı değiştirmeden önizle
python scraper.py             # ilanlar.json dosyasını güncelle
```
`scraper.py`, **Kariyer Kapısı RSS**, **Memurlar.net** ve **ÖSYM** kaynaklarını tarar; akademik/lisans/yönetmelik gürültülerini eler ve çift ilanları tekilleştirir. Kaynaklardan biri geçici olarak yanıt vermezse diğer kaynaklar güncellenmeye devam eder ve yanıt vermeyen kaynağın mevcut geçerli kayıtları korunur.

## GitHub Pages ile Ücretsiz Yayınlama (0 TL)
1. GitHub'da **`kadro-pusula`** adında **Public** bir depo açın ve bu klasörün **içindeki tüm dosyaları** (`.github` klasörü dahil) deponun köküne yükleyin.
2. **Settings → Pages → Build and deployment** altında **Deploy from a branch** → `main` / `/(root)` seçip kaydedin.
3. **Actions** sekmesinde `Kadro Pusula İlan Güncelleme` iş akışı Türkiye saatiyle her gün **09:00 ve 18:00**'de otomatik çalışır (elle de başlatabilirsiniz).
4. **Telefona Kurma:** GitHub Pages linkini iPhone'da Safari ile açın → **Paylaş (↑)** → **Ana Ekrana Ekle**.
5. **İsteğe Bağlı Mobil Push / Bildirim:** GitHub **Settings → Secrets and variables → Actions** bölümüne `NTFY_TOPIC` (ücretsiz `ntfy` uygulaması), `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID` veya SMTP bilgilerini ekleyebilirsiniz.
