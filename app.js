const STORAGE_KEYS = {
  profile: "kadroTakip_profile_v1",
  filters: "kadroTakip_filters_v1",
  tracking: "kadroTakip_tracking_v1",
  hidden: "kadroTakip_hidden_v1",
  notes: "kadroTakip_notes_v1",
  checklists: "kadroTakip_checklists_v1",
  prefs: "kadroTakip_prefs_v1",
  theme: "kadroTakip_theme_v1",
  onboarded: "kadroTakip_onboarded_v1"
};

const DEFAULT_PROFILE = {
  score: 81,
  codes: ["2001"],
  cities: [],
  age: "",
  license: "",
  gender: "",
  certificates: []
};

const DEFAULT_FILTERS = {
  cities: [],
  allTurkey: true,
  recruitments: [],
  interviewless: false,
  channels: [],
  institutionType: "",
  deadline: "",
  quickSuitable: false,
  quickUrgent: false,
  quickNew: false,
  quickCity: ""
};

const LICENSE_INCLUDES = {
  A1: ["A1"],
  A2: ["A1", "A2"],
  A: ["A1", "A2", "A"],
  B: ["B"],
  BE: ["B", "BE"],
  C: ["B", "C"],
  CE: ["B", "BE", "C", "CE"],
  D: ["B", "D"],
  DE: ["B", "BE", "D", "DE"]
};

const FALLBACK_DATA = {"updated_at": "2026-12-17T19:51:00+03:00", "is_sample": false, "source_note": "Kariyer Kapısı RSS, Memurlar.net ve ÖSYM canlı akışından derlenmiştir. P94 şartı özet metinde geçmeyen ilanlar ayrıca işaretlenir.", "listings": [{"id": "kk-453983a804d9a9", "education_level": "belirsiz", "score_type": null, "institution": "Gümüşhane Üniversitesi Rektörlüğü", "institution_type": "Üniversite", "position": "ÖSYM Merkezi Yerleştirme Duyurusu (Sözleşmeli Personel Alımı)", "city": "Gümüşhane", "quota": null, "minimum_score": null, "previous_cutoff": null, "qualification_codes": [], "recruitment_type": "merkezi", "has_interview": false, "application_channel": "Kariyer Kapısı", "age_min": null, "age_max": null, "license_requirement": null, "gender_requirement": null, "required_certificates": [], "published_at": "2026-12-17", "application_deadline": null, "official_url": "https://kariyerkapisi.gov.tr/IlanDetay?i=8949b5ba-6f26-4db5-add9-926544b07209", "secondary_url": null, "needs_detail_check": true, "ortaogretim_verified": false, "summary": "Gümüşhane Üniversitesi Rektörlüğü — ÖSYM Merkezi Yerleştirme Duyurusu (Sözleşmeli Personel Alımı)", "full_requirements": "Bu ilan canlı kaynaktan özet olarak alınmıştır. Kesin mezuniyet (Ortaöğretim/P94), taban puan ve nitelik kodu şartlarını resmi ilan bağlantısından kontrol ediniz.", "required_documents": ["KPSS P94 Sonuç Belgesi", "Lise Diploması / e-Devlet Mezuniyet Belgesi", "T.C. Kimlik Kartı"], "source_url": null, "source_label": null}, {"id": "kk-cdb782ffa0f011", "education_level": "belirsiz", "score_type": null, "institution": "Devlet Hava Meydanları İşletmesi Genel Müdürlüğü", "institution_type": "Kamu Kurumu", "position": "ÖSYM Merkezi Yerleştirme Duyurusu (KPSS-2026/2)", "city": "Türkiye Geneli", "quota": null, "minimum_score": null, "previous_cutoff": null, "qualification_codes": [], "recruitment_type": "merkezi", "has_interview": false, "application_channel": "Kariyer Kapısı", "age_min": null, "age_max": null, "license_requirement": null, "gender_requirement": null, "required_certificates": [], "published_at": "2026-12-17", "application_deadline": null, "official_url": "https://kariyerkapisi.gov.tr/IlanDetay?i=97f45197-86c1-4dad-9c4a-b6a11663a76a", "secondary_url": null, "needs_detail_check": true, "ortaogretim_verified": false, "summary": "Devlet Hava Meydanları İşletmesi Genel Müdürlüğü — ÖSYM Merkezi Yerleştirme Duyurusu (KPSS-2026/2)", "full_requirements": "Bu ilan canlı kaynaktan özet olarak alınmıştır. Kesin mezuniyet (Ortaöğretim/P94), taban puan ve nitelik kodu şartlarını resmi ilan bağlantısından kontrol ediniz.", "required_documents": ["KPSS P94 Sonuç Belgesi", "Lise Diploması / e-Devlet Mezuniyet Belgesi", "T.C. Kimlik Kartı"], "source_url": null, "source_label": null}, {"id": "kk-4d34d4dfe732e5", "education_level": "belirsiz", "score_type": null, "institution": "Kırşehir Ahi Evran Üniversitesi Rektörlüğü", "institution_type": "Üniversite", "position": "ÖSYM Merkezi Yerleştirme Duyurusu (Sözleşmeli Personel Alımı)", "city": "Kırşehir", "quota": null, "minimum_score": null, "previous_cutoff": null, "qualification_codes": [], "recruitment_type": "merkezi", "has_interview": false, "application_channel": "Kariyer Kapısı", "age_min": null, "age_max": null, "license_requirement": null, "gender_requirement": null, "required_certificates": [], "published_at": "2026-12-17", "application_deadline": null, "official_url": "https://kariyerkapisi.gov.tr/IlanDetay?i=dd1fa202-73fb-44d1-a821-be81544f05a9", "secondary_url": null, "needs_detail_check": true, "ortaogretim_verified": false, "summary": "Kırşehir Ahi Evran Üniversitesi Rektörlüğü — ÖSYM Merkezi Yerleştirme Duyurusu (Sözleşmeli Personel Alımı)", "full_requirements": "Bu ilan canlı kaynaktan özet olarak alınmıştır. Kesin mezuniyet (Ortaöğretim/P94), taban puan ve nitelik kodu şartlarını resmi ilan bağlantısından kontrol ediniz.", "required_documents": ["KPSS P94 Sonuç Belgesi", "Lise Diploması / e-Devlet Mezuniyet Belgesi", "T.C. Kimlik Kartı"], "source_url": null, "source_label": null}, {"id": "kk-89a1ed85afafa8", "education_level": "belirsiz", "score_type": null, "institution": "Karayolları Genel Müdürlüğü", "institution_type": "Kamu Kurumu", "position": "Sözleşmeli Personel Alım - 14 Adet", "city": "Türkiye Geneli", "quota": 14, "minimum_score": null, "previous_cutoff": null, "qualification_codes": [], "recruitment_type": "sozlesmeli", "has_interview": null, "application_channel": "Kariyer Kapısı", "age_min": null, "age_max": null, "license_requirement": null, "gender_requirement": null, "required_certificates": [], "published_at": "2026-12-02", "application_deadline": null, "official_url": "https://kariyerkapisi.gov.tr/IlanDetay?i=8b27a0d4-9c23-4999-92f2-90964dfa52f2", "secondary_url": null, "needs_detail_check": true, "ortaogretim_verified": false, "summary": "Karayolları Genel Müdürlüğü — Sözleşmeli Personel Alım - 14 Adet", "full_requirements": "Bu ilan canlı kaynaktan özet olarak alınmıştır. Kesin mezuniyet (Ortaöğretim/P94), taban puan ve nitelik kodu şartlarını resmi ilan bağlantısından kontrol ediniz.", "required_documents": ["KPSS P94 Sonuç Belgesi", "Lise Diploması / e-Devlet Mezuniyet Belgesi", "T.C. Kimlik Kartı"], "source_url": null, "source_label": null}, {"id": "kk-bf16ebc5b00da8", "education_level": "belirsiz", "score_type": null, "institution": "İçişleri Bakanlığı", "institution_type": "Bakanlık", "position": "2026 Yılı Merkez ve Taşra Teşkilatında Çalıştırılmak Üzere 4/B Sözleşmeli Personel Alımına İlişkin Sözlü Sınav Duyurusu", "city": "Türkiye Geneli", "quota": null, "minimum_score": null, "previous_cutoff": null, "qualification_codes": [], "recruitment_type": "sozlesmeli", "has_interview": true, "application_channel": "Kariyer Kapısı", "age_min": null, "age_max": null, "license_requirement": null, "gender_requirement": null, "required_certificates": [], "published_at": "2026-11-23", "application_deadline": null, "official_url": "https://kariyerkapisi.gov.tr/IlanDetay?i=667b7787-181b-4063-af99-0f8f07ba1293", "secondary_url": null, "needs_detail_check": true, "ortaogretim_verified": false, "summary": "İçişleri Bakanlığı — 2026 Yılı Merkez ve Taşra Teşkilatında Çalıştırılmak Üzere 4/B Sözleşmeli Personel Alımına İlişkin Sözlü Sınav Duyurusu", "full_requirements": "Bu ilan canlı kaynaktan özet olarak alınmıştır. Kesin mezuniyet (Ortaöğretim/P94), taban puan ve nitelik kodu şartlarını resmi ilan bağlantısından kontrol ediniz.", "required_documents": ["KPSS P94 Sonuç Belgesi", "Lise Diploması / e-Devlet Mezuniyet Belgesi", "T.C. Kimlik Kartı"], "source_url": null, "source_label": null}, {"id": "kk-0ddd147796fd1e", "education_level": "belirsiz", "score_type": null, "institution": "Hakimler ve Savcılar Kurulu Başkanlığı", "institution_type": "Kamu Kurumu", "position": "8 Personel Alımı", "city": "Türkiye Geneli", "quota": 8, "minimum_score": null, "previous_cutoff": null, "qualification_codes": [], "recruitment_type": "sozlesmeli", "has_interview": null, "application_channel": "Kariyer Kapısı", "age_min": null, "age_max": null, "license_requirement": null, "gender_requirement": null, "required_certificates": [], "published_at": "2026-12-14", "application_deadline": null, "official_url": "https://kariyerkapisi.gov.tr/IlanDetay?i=23e7a18e-d4dc-4da0-b402-5048c419dd4f", "secondary_url": null, "needs_detail_check": true, "ortaogretim_verified": false, "summary": "Hakimler ve Savcılar Kurulu Başkanlığı — 8 Personel Alımı", "full_requirements": "Bu ilan canlı kaynaktan özet olarak alınmıştır. Kesin mezuniyet (Ortaöğretim/P94), taban puan ve nitelik kodu şartlarını resmi ilan bağlantısından kontrol ediniz.", "required_documents": ["KPSS P94 Sonuç Belgesi", "Lise Diploması / e-Devlet Mezuniyet Belgesi", "T.C. Kimlik Kartı"], "source_url": null, "source_label": null}, {"id": "kk-9b2792a463d8be", "education_level": "belirsiz", "score_type": null, "institution": "Tarım ve Orman Bakanlığı", "institution_type": "Bakanlık", "position": "128 Sözleşmeli Personel Alım İlanı", "city": "Türkiye Geneli", "quota": 128, "minimum_score": null, "previous_cutoff": null, "qualification_codes": [], "recruitment_type": "sozlesmeli", "has_interview": null, "application_channel": "Kariyer Kapısı", "age_min": null, "age_max": null, "license_requirement": null, "gender_requirement": null, "required_certificates": [], "published_at": "2026-12-13", "application_deadline": null, "official_url": "https://kariyerkapisi.gov.tr/IlanDetay?i=43ffacf3-c573-4469-8108-08b63a69ae6d", "secondary_url": null, "needs_detail_check": true, "ortaogretim_verified": false, "summary": "Tarım ve Orman Bakanlığı — 128 Sözleşmeli Personel Alım İlanı", "full_requirements": "Bu ilan canlı kaynaktan özet olarak alınmıştır. Kesin mezuniyet (Ortaöğretim/P94), taban puan ve nitelik kodu şartlarını resmi ilan bağlantısından kontrol ediniz.", "required_documents": ["KPSS P94 Sonuç Belgesi", "Lise Diploması / e-Devlet Mezuniyet Belgesi", "T.C. Kimlik Kartı"], "source_url": null, "source_label": null}, {"id": "kk-564109ab89ed74", "education_level": "belirsiz", "score_type": null, "institution": "Selçuk Üniversitesi Rektörlüğü", "institution_type": "Üniversite", "position": "Sözleşmeli (4/B) Personel Alım İlanı", "city": "Konya", "quota": null, "minimum_score": null, "previous_cutoff": null, "qualification_codes": [], "recruitment_type": "sozlesmeli", "has_interview": null, "application_channel": "Kariyer Kapısı", "age_min": null, "age_max": null, "license_requirement": null, "gender_requirement": null, "required_certificates": [], "published_at": "2026-12-04", "application_deadline": null, "official_url": "https://kariyerkapisi.gov.tr/IlanDetay?i=f175acc7-8a3a-4916-8ecf-d26c5189ebe1", "secondary_url": null, "needs_detail_check": true, "ortaogretim_verified": false, "summary": "Selçuk Üniversitesi Rektörlüğü — Sözleşmeli (4/B) Personel Alım İlanı", "full_requirements": "Bu ilan canlı kaynaktan özet olarak alınmıştır. Kesin mezuniyet (Ortaöğretim/P94), taban puan ve nitelik kodu şartlarını resmi ilan bağlantısından kontrol ediniz.", "required_documents": ["KPSS P94 Sonuç Belgesi", "Lise Diploması / e-Devlet Mezuniyet Belgesi", "T.C. Kimlik Kartı"], "source_url": null, "source_label": null}, {"id": "kk-a43d332321d405", "education_level": "belirsiz", "score_type": null, "institution": "İstanbul Üniversitesi-Cerrahpaşa Rektörlüğü", "institution_type": "Üniversite", "position": "Sözleşmeli Personel Alım İlanı (5 Aralık 2026)", "city": "İstanbul", "quota": null, "minimum_score": null, "previous_cutoff": null, "qualification_codes": [], "recruitment_type": "sozlesmeli", "has_interview": null, "application_channel": "Kariyer Kapısı", "age_min": null, "age_max": null, "license_requirement": null, "gender_requirement": null, "required_certificates": [], "published_at": "2026-12-05", "application_deadline": null, "official_url": "https://kariyerkapisi.gov.tr/IlanDetay?i=30316ddf-e3f1-47a3-8bed-5b994ccd26f4", "secondary_url": null, "needs_detail_check": true, "ortaogretim_verified": false, "summary": "İstanbul Üniversitesi-Cerrahpaşa Rektörlüğü — Sözleşmeli Personel Alım İlanı (5 Aralık 2026)", "full_requirements": "Bu ilan canlı kaynaktan özet olarak alınmıştır. Kesin mezuniyet (Ortaöğretim/P94), taban puan ve nitelik kodu şartlarını resmi ilan bağlantısından kontrol ediniz.", "required_documents": ["KPSS P94 Sonuç Belgesi", "Lise Diploması / e-Devlet Mezuniyet Belgesi", "T.C. Kimlik Kartı"], "source_url": null, "source_label": null}, {"id": "kk-364f0e9ab13a97", "education_level": "belirsiz", "score_type": null, "institution": "Sivas Bilim ve Teknoloji Üniversitesi Rektörlüğü", "institution_type": "Üniversite", "position": "08.12.2026 Tarihli Sözleşmeli Personel Alım İlanı", "city": "Sivas", "quota": null, "minimum_score": null, "previous_cutoff": null, "qualification_codes": [], "recruitment_type": "sozlesmeli", "has_interview": null, "application_channel": "Kariyer Kapısı", "age_min": null, "age_max": null, "license_requirement": null, "gender_requirement": null, "required_certificates": [], "published_at": "2026-12-08", "application_deadline": null, "official_url": "https://kariyerkapisi.gov.tr/IlanDetay?i=7ea1c008-810a-4f76-bd26-a673d1d7ed4c", "secondary_url": null, "needs_detail_check": true, "ortaogretim_verified": false, "summary": "Sivas Bilim ve Teknoloji Üniversitesi Rektörlüğü — 08.12.2026 Tarihli Sözleşmeli Personel Alım İlanı", "full_requirements": "Bu ilan canlı kaynaktan özet olarak alınmıştır. Kesin mezuniyet (Ortaöğretim/P94), taban puan ve nitelik kodu şartlarını resmi ilan bağlantısından kontrol ediniz.", "required_documents": ["KPSS P94 Sonuç Belgesi", "Lise Diploması / e-Devlet Mezuniyet Belgesi", "T.C. Kimlik Kartı"], "source_url": null, "source_label": null}, {"id": "kk-8f8b82e0cb1ad5", "education_level": "belirsiz", "score_type": null, "institution": "Alanya Alaaddin Keykubat Üniversitesi Rektörlüğü", "institution_type": "Üniversite", "position": "4/B Sözleşmeli Personel Alım İlanı", "city": "Antalya", "quota": null, "minimum_score": null, "previous_cutoff": null, "qualification_codes": [], "recruitment_type": "sozlesmeli", "has_interview": null, "application_channel": "Kariyer Kapısı", "age_min": null, "age_max": null, "license_requirement": null, "gender_requirement": null, "required_certificates": [], "published_at": "2026-12-08", "application_deadline": null, "official_url": "https://kariyerkapisi.gov.tr/IlanDetay?i=c77b691f-b201-4bca-885b-a8fc19ce6b6e", "secondary_url": null, "needs_detail_check": true, "ortaogretim_verified": false, "summary": "Alanya Alaaddin Keykubat Üniversitesi Rektörlüğü — 4/B Sözleşmeli Personel Alım İlanı", "full_requirements": "Bu ilan canlı kaynaktan özet olarak alınmıştır. Kesin mezuniyet (Ortaöğretim/P94), taban puan ve nitelik kodu şartlarını resmi ilan bağlantısından kontrol ediniz.", "required_documents": ["KPSS P94 Sonuç Belgesi", "Lise Diploması / e-Devlet Mezuniyet Belgesi", "T.C. Kimlik Kartı"], "source_url": null, "source_label": null}, {"id": "kk-d168bc09c0d03b", "education_level": "belirsiz", "score_type": null, "institution": "Munzur Üniversitesi Rektörlüğü", "institution_type": "Üniversite", "position": "4-B Sözleşmeli Personel Alım İlanı", "city": "Tunceli", "quota": 10, "minimum_score": null, "previous_cutoff": null, "qualification_codes": [], "recruitment_type": "sozlesmeli", "has_interview": null, "application_channel": "Kariyer Kapısı", "age_min": null, "age_max": null, "license_requirement": null, "gender_requirement": null, "required_certificates": [], "published_at": "2026-12-09", "application_deadline": "2026-12-23", "official_url": "https://kariyerkapisi.gov.tr/IlanDetay?i=1ddda58f-e0b0-4fd3-b59c-9c988e0b7fe5", "secondary_url": "https://ilan.memurlar.net/ilan/87200/munzur-universitesi-10-sozlesmeli-personel-alacak.html", "needs_detail_check": true, "ortaogretim_verified": false, "summary": "Munzur Üniversitesi Rektörlüğü — 4-B Sözleşmeli Personel Alım İlanı", "full_requirements": "Bu ilan canlı kaynaktan özet olarak alınmıştır. Kesin mezuniyet (Ortaöğretim/P94), taban puan ve nitelik kodu şartlarını resmi ilan bağlantısından kontrol ediniz.", "required_documents": ["KPSS P94 Sonuç Belgesi", "Lise Diploması / e-Devlet Mezuniyet Belgesi", "T.C. Kimlik Kartı"], "source_url": null, "source_label": null}, {"id": "kk-ca12e4ecdcab46", "education_level": "belirsiz", "score_type": null, "institution": "Elektrik Üretim Anonim Şirketi Genel Müdürlüğü", "institution_type": "Kamu Kurumu", "position": "Sözleşmeli Personel Alımı", "city": "Türkiye Geneli", "quota": null, "minimum_score": null, "previous_cutoff": null, "qualification_codes": [], "recruitment_type": "sozlesmeli", "has_interview": null, "application_channel": "Kariyer Kapısı", "age_min": null, "age_max": null, "license_requirement": null, "gender_requirement": null, "required_certificates": [], "published_at": "2026-12-17", "application_deadline": null, "official_url": "https://kariyerkapisi.gov.tr/IlanDetay?i=05df4018-1e84-446c-a0b1-df574f8647f1", "secondary_url": null, "needs_detail_check": true, "ortaogretim_verified": false, "summary": "Elektrik Üretim Anonim Şirketi Genel Müdürlüğü — Sözleşmeli Personel Alımı", "full_requirements": "Bu ilan canlı kaynaktan özet olarak alınmıştır. Kesin mezuniyet (Ortaöğretim/P94), taban puan ve nitelik kodu şartlarını resmi ilan bağlantısından kontrol ediniz.", "required_documents": ["KPSS P94 Sonuç Belgesi", "Lise Diploması / e-Devlet Mezuniyet Belgesi", "T.C. Kimlik Kartı"], "source_url": null, "source_label": null}, {"id": "kk-03948c10024a72", "education_level": "belirsiz", "score_type": null, "institution": "Marmara Üniversitesi Rektörlüğü", "institution_type": "Üniversite", "position": "Sözleşmeli Personel Alımı İlanı (11.12.2026)", "city": "İstanbul", "quota": null, "minimum_score": null, "previous_cutoff": null, "qualification_codes": [], "recruitment_type": "sozlesmeli", "has_interview": null, "application_channel": "Kariyer Kapısı", "age_min": null, "age_max": null, "license_requirement": null, "gender_requirement": null, "required_certificates": [], "published_at": "2026-12-11", "application_deadline": null, "official_url": "https://kariyerkapisi.gov.tr/IlanDetay?i=a2f9194e-d8e2-4525-97a9-452b8e2d2f18", "secondary_url": null, "needs_detail_check": true, "ortaogretim_verified": false, "summary": "Marmara Üniversitesi Rektörlüğü — Sözleşmeli Personel Alımı İlanı (11.12.2026)", "full_requirements": "Bu ilan canlı kaynaktan özet olarak alınmıştır. Kesin mezuniyet (Ortaöğretim/P94), taban puan ve nitelik kodu şartlarını resmi ilan bağlantısından kontrol ediniz.", "required_documents": ["KPSS P94 Sonuç Belgesi", "Lise Diploması / e-Devlet Mezuniyet Belgesi", "T.C. Kimlik Kartı"], "source_url": null, "source_label": null}, {"id": "kk-4d82e8d1e93f92", "education_level": "belirsiz", "score_type": null, "institution": "Siber Güvenlik Başkanlığı", "institution_type": "Kamu Kurumu", "position": "2026 Yılı Sözleşmeli Personel Alım İlanı", "city": "Türkiye Geneli", "quota": 255, "minimum_score": null, "previous_cutoff": null, "qualification_codes": [], "recruitment_type": "sozlesmeli", "has_interview": null, "application_channel": "Kariyer Kapısı", "age_min": null, "age_max": null, "license_requirement": null, "gender_requirement": null, "required_certificates": [], "published_at": "2026-12-13", "application_deadline": "2026-12-25", "official_url": "https://kariyerkapisi.gov.tr/IlanDetay?i=54ca1398-d1f3-4153-b224-432afdb2fbfc", "secondary_url": "https://ilan.memurlar.net/ilan/87233/siber-guvenlik-baskanligi-255-sozlesmeli-personel-alacak.html", "needs_detail_check": true, "ortaogretim_verified": false, "summary": "Siber Güvenlik Başkanlığı — 2026 Yılı Sözleşmeli Personel Alım İlanı", "full_requirements": "Bu ilan canlı kaynaktan özet olarak alınmıştır. Kesin mezuniyet (Ortaöğretim/P94), taban puan ve nitelik kodu şartlarını resmi ilan bağlantısından kontrol ediniz.", "required_documents": ["KPSS P94 Sonuç Belgesi", "Lise Diploması / e-Devlet Mezuniyet Belgesi", "T.C. Kimlik Kartı"], "source_url": null, "source_label": null}, {"id": "kk-51533e1f3fdcd2", "education_level": "belirsiz", "score_type": null, "institution": "Atatürk Üniversitesi Rektörlüğü", "institution_type": "Üniversite", "position": "Sözleşmeli Personel Alım İlanı (2026-2)", "city": "Erzurum", "quota": null, "minimum_score": null, "previous_cutoff": null, "qualification_codes": [], "recruitment_type": "sozlesmeli", "has_interview": null, "application_channel": "Kariyer Kapısı", "age_min": null, "age_max": null, "license_requirement": null, "gender_requirement": null, "required_certificates": [], "published_at": "2026-12-14", "application_deadline": null, "official_url": "https://kariyerkapisi.gov.tr/IlanDetay?i=6c29ceff-ac22-42b4-8f81-d71c4cea21d4", "secondary_url": null, "needs_detail_check": true, "ortaogretim_verified": false, "summary": "Atatürk Üniversitesi Rektörlüğü — Sözleşmeli Personel Alım İlanı (2026-2)", "full_requirements": "Bu ilan canlı kaynaktan özet olarak alınmıştır. Kesin mezuniyet (Ortaöğretim/P94), taban puan ve nitelik kodu şartlarını resmi ilan bağlantısından kontrol ediniz.", "required_documents": ["KPSS P94 Sonuç Belgesi", "Lise Diploması / e-Devlet Mezuniyet Belgesi", "T.C. Kimlik Kartı"], "source_url": null, "source_label": null}, {"id": "kk-0bace057bc10cd", "education_level": "belirsiz", "score_type": null, "institution": "Bursa Teknik Üniversitesi Rektörlüğü", "institution_type": "Üniversite", "position": "2 Sözleşmeli Destek Personeli Alımı", "city": "Bursa", "quota": 2, "minimum_score": null, "previous_cutoff": null, "qualification_codes": [], "recruitment_type": "sozlesmeli", "has_interview": null, "application_channel": "Kariyer Kapısı", "age_min": null, "age_max": null, "license_requirement": null, "gender_requirement": null, "required_certificates": [], "published_at": "2026-12-10", "application_deadline": null, "official_url": "https://kariyerkapisi.gov.tr/IlanDetay?i=821e19f7-68cb-4a86-ab43-808a1aa7ee69", "secondary_url": null, "needs_detail_check": true, "ortaogretim_verified": false, "summary": "Bursa Teknik Üniversitesi Rektörlüğü — 2 Sözleşmeli Destek Personeli Alımı", "full_requirements": "Bu ilan canlı kaynaktan özet olarak alınmıştır. Kesin mezuniyet (Ortaöğretim/P94), taban puan ve nitelik kodu şartlarını resmi ilan bağlantısından kontrol ediniz.", "required_documents": ["KPSS P94 Sonuç Belgesi", "Lise Diploması / e-Devlet Mezuniyet Belgesi", "T.C. Kimlik Kartı"], "source_url": null, "source_label": null}, {"id": "kk-294f5a92bff01a", "education_level": "belirsiz", "score_type": null, "institution": "Gazi Üniversitesi Rektörlüğü", "institution_type": "Üniversite", "position": "20 Adet Sözleşmeli Personel Alım İlanı (14.12.2026)", "city": "Ankara", "quota": 20, "minimum_score": null, "previous_cutoff": null, "qualification_codes": [], "recruitment_type": "sozlesmeli", "has_interview": null, "application_channel": "Kariyer Kapısı", "age_min": null, "age_max": null, "license_requirement": null, "gender_requirement": null, "required_certificates": [], "published_at": "2026-12-14", "application_deadline": "2026-12-29", "official_url": "https://kariyerkapisi.gov.tr/IlanDetay?i=445bafe2-59af-4147-8dc8-0c895c85c746", "secondary_url": "https://ilan.memurlar.net/ilan/87227/gazi-universitesi-20-sozlesmeli-personel-alacak.html", "needs_detail_check": true, "ortaogretim_verified": false, "summary": "Gazi Üniversitesi Rektörlüğü — 20 Adet Sözleşmeli Personel Alım İlanı (14.12.2026)", "full_requirements": "Bu ilan canlı kaynaktan özet olarak alınmıştır. Kesin mezuniyet (Ortaöğretim/P94), taban puan ve nitelik kodu şartlarını resmi ilan bağlantısından kontrol ediniz.", "required_documents": ["KPSS P94 Sonuç Belgesi", "Lise Diploması / e-Devlet Mezuniyet Belgesi", "T.C. Kimlik Kartı"], "source_url": null, "source_label": null}, {"id": "kk-7bd30439506a10", "education_level": "belirsiz", "score_type": null, "institution": "Mardin Artuklu Üniversitesi Rektörlüğü", "institution_type": "Üniversite", "position": "4B Sözleşmeli Personel Alımı", "city": "Mardin", "quota": 2, "minimum_score": null, "previous_cutoff": null, "qualification_codes": [], "recruitment_type": "sozlesmeli", "has_interview": null, "application_channel": "Kariyer Kapısı", "age_min": null, "age_max": null, "license_requirement": null, "gender_requirement": null, "required_certificates": [], "published_at": "2026-12-15", "application_deadline": null, "official_url": "https://kariyerkapisi.gov.tr/IlanDetay?i=80bfcf58-ee4c-42de-b2e1-55d33812395e", "secondary_url": "https://ilan.memurlar.net/ilan/87239/mardin-artuklu-universitesi-2-sozlesmeli-personel-alacak.html", "needs_detail_check": true, "ortaogretim_verified": false, "summary": "Mardin Artuklu Üniversitesi Rektörlüğü — 4B Sözleşmeli Personel Alımı", "full_requirements": "Bu ilan canlı kaynaktan özet olarak alınmıştır. Kesin mezuniyet (Ortaöğretim/P94), taban puan ve nitelik kodu şartlarını resmi ilan bağlantısından kontrol ediniz.", "required_documents": ["KPSS P94 Sonuç Belgesi", "Lise Diploması / e-Devlet Mezuniyet Belgesi", "T.C. Kimlik Kartı"], "source_url": null, "source_label": null}, {"id": "kk-9b3e3d1573ae6e", "education_level": "belirsiz", "score_type": null, "institution": "Nükleer Düzenleme Kurumu Başkanlığı", "institution_type": "Kamu Kurumu", "position": "Nükleer Düzenleme Kurumu Personel Alımı Giriş Sınavı İlanı", "city": "Türkiye Geneli", "quota": 7, "minimum_score": null, "previous_cutoff": null, "qualification_codes": [], "recruitment_type": "sozlesmeli", "has_interview": true, "application_channel": "Kariyer Kapısı", "age_min": null, "age_max": null, "license_requirement": null, "gender_requirement": null, "required_certificates": [], "published_at": "2026-12-17", "application_deadline": "2026-12-31", "official_url": "https://kariyerkapisi.gov.tr/IlanDetay?i=378b8c4b-4957-4880-98fb-008725c4f164", "secondary_url": "https://ilan.memurlar.net/ilan/87203/nukleer-duzenleme-kurumu-7-vkhi-alacak.html", "needs_detail_check": true, "ortaogretim_verified": false, "summary": "Nükleer Düzenleme Kurumu Başkanlığı — Nükleer Düzenleme Kurumu Personel Alımı Giriş Sınavı İlanı", "full_requirements": "Bu ilan canlı kaynaktan özet olarak alınmıştır. Kesin mezuniyet (Ortaöğretim/P94), taban puan ve nitelik kodu şartlarını resmi ilan bağlantısından kontrol ediniz.", "required_documents": ["KPSS P94 Sonuç Belgesi", "Lise Diploması / e-Devlet Mezuniyet Belgesi", "T.C. Kimlik Kartı"], "source_url": null, "source_label": null}, {"id": "mn-17174d5e09e91a", "education_level": "belirsiz", "score_type": null, "institution": "İstanbul Kadıköy Belediyesi", "institution_type": "Belediye", "position": "31 Zabıta Memuru Alımı", "city": "İstanbul", "quota": 31, "minimum_score": null, "previous_cutoff": null, "qualification_codes": [], "recruitment_type": "sozlesmeli", "has_interview": null, "application_channel": "Belirtilmemiş", "age_min": null, "age_max": null, "license_requirement": null, "gender_requirement": null, "required_certificates": [], "published_at": "2026-12-17", "application_deadline": null, "official_url": null, "secondary_url": null, "needs_detail_check": true, "ortaogretim_verified": false, "summary": "İstanbul Kadıköy Belediyesi 31 zabıta memuru alacak", "full_requirements": "Bu ilan canlı kaynaktan özet olarak alınmıştır. Kesin mezuniyet (Ortaöğretim/P94), taban puan ve nitelik kodu şartlarını resmi ilan bağlantısından kontrol ediniz.", "required_documents": ["KPSS P94 Sonuç Belgesi", "Lise Diploması / e-Devlet Mezuniyet Belgesi", "T.C. Kimlik Kartı"], "source_url": "https://ilan.memurlar.net/ilan/87279/istanbul-kadikoy-belediyesi-31-zabita-memuru-alacak.html", "source_label": "Memurlar.net"}, {"id": "mn-ff893843da1bf9", "education_level": "belirsiz", "score_type": null, "institution": "Doğa Koruma ve Milli Parklar Genel Müdürlüğü", "institution_type": "Kamu Kurumu", "position": "8 Sözleşmeli Personel Alımı", "city": "Türkiye Geneli", "quota": 8, "minimum_score": null, "previous_cutoff": null, "qualification_codes": [], "recruitment_type": "sozlesmeli", "has_interview": null, "application_channel": "Belirtilmemiş", "age_min": null, "age_max": null, "license_requirement": null, "gender_requirement": null, "required_certificates": [], "published_at": "2026-12-17", "application_deadline": null, "official_url": null, "secondary_url": null, "needs_detail_check": true, "ortaogretim_verified": false, "summary": "Doğa Koruma ve Milli Parklar Genel Müdürlüğü 8 Sözleşmeli Personel Alacak", "full_requirements": "Bu ilan canlı kaynaktan özet olarak alınmıştır. Kesin mezuniyet (Ortaöğretim/P94), taban puan ve nitelik kodu şartlarını resmi ilan bağlantısından kontrol ediniz.", "required_documents": ["KPSS P94 Sonuç Belgesi", "Lise Diploması / e-Devlet Mezuniyet Belgesi", "T.C. Kimlik Kartı"], "source_url": "https://ilan.memurlar.net/ilan/87273/doga-koruma-ve-milli-parklar-genel-mudurlugu-8-sozlesmeli-personel-alacak.html", "source_label": "Memurlar.net"}, {"id": "mn-05cf33bd22f886", "education_level": "belirsiz", "score_type": null, "institution": "Diyanet", "institution_type": "Kamu Kurumu", "position": "20 Personel Alımı", "city": "Türkiye Geneli", "quota": 20, "minimum_score": null, "previous_cutoff": null, "qualification_codes": [], "recruitment_type": "sozlesmeli", "has_interview": null, "application_channel": "Belirtilmemiş", "age_min": null, "age_max": null, "license_requirement": null, "gender_requirement": null, "required_certificates": [], "published_at": "2026-12-17", "application_deadline": null, "official_url": null, "secondary_url": null, "needs_detail_check": true, "ortaogretim_verified": false, "summary": "Diyanet 20 Personel Alacak", "full_requirements": "Bu ilan canlı kaynaktan özet olarak alınmıştır. Kesin mezuniyet (Ortaöğretim/P94), taban puan ve nitelik kodu şartlarını resmi ilan bağlantısından kontrol ediniz.", "required_documents": ["KPSS P94 Sonuç Belgesi", "Lise Diploması / e-Devlet Mezuniyet Belgesi", "T.C. Kimlik Kartı"], "source_url": "https://ilan.memurlar.net/ilan/87270/diyanet-20-personel-alacak.html", "source_label": "Memurlar.net"}, {"id": "mn-d7e10bcdfb9b0f", "education_level": "belirsiz", "score_type": null, "institution": "Konya Büyükşehir Belediyesi", "institution_type": "Belediye", "position": "246 Memur, Mühendis ve İtfaiye Eri Alımı", "city": "Konya", "quota": 246, "minimum_score": null, "previous_cutoff": null, "qualification_codes": [], "recruitment_type": "sozlesmeli", "has_interview": null, "application_channel": "Belirtilmemiş", "age_min": null, "age_max": null, "license_requirement": null, "gender_requirement": null, "required_certificates": [], "published_at": "2026-12-17", "application_deadline": null, "official_url": null, "secondary_url": null, "needs_detail_check": true, "ortaogretim_verified": false, "summary": "Konya Büyükşehir Belediyesi 246 memur, mühendis ve itfaiye eri alacak Konya Büyükşehir Belediyesi, 146 memur ve 100 itfaiye eri alacak. İtfaiye eri başvuruları Ocak'ta, memur başvuruları Şubat 2027'de yapılacak.", "full_requirements": "Bu ilan canlı kaynaktan özet olarak alınmıştır. Kesin mezuniyet (Ortaöğretim/P94), taban puan ve nitelik kodu şartlarını resmi ilan bağlantısından kontrol ediniz.", "required_documents": ["KPSS P94 Sonuç Belgesi", "Lise Diploması / e-Devlet Mezuniyet Belgesi", "T.C. Kimlik Kartı"], "source_url": "https://ilan.memurlar.net/ilan/87269/konya-buyuksehir-belediyesi-246-memur-muhendis-ve-itfaiye-eri-alacak.html", "source_label": "Memurlar.net"}, {"id": "mn-04d7146a3d5282", "education_level": "belirsiz", "score_type": null, "institution": "Adalet Bakanlığı", "institution_type": "Bakanlık", "position": "40 Sözleşmeli Personel Alımı", "city": "Türkiye Geneli", "quota": 40, "minimum_score": null, "previous_cutoff": null, "qualification_codes": [], "recruitment_type": "sozlesmeli", "has_interview": null, "application_channel": "Belirtilmemiş", "age_min": null, "age_max": null, "license_requirement": null, "gender_requirement": null, "required_certificates": [], "published_at": "2026-12-17", "application_deadline": "2026-12-29", "official_url": null, "secondary_url": null, "needs_detail_check": true, "ortaogretim_verified": false, "summary": "Adalet Bakanlığı 40 Sözleşmeli Personel Alacak. Son başvuru tarihi 29 Aralık 2026", "full_requirements": "Bu ilan canlı kaynaktan özet olarak alınmıştır. Kesin mezuniyet (Ortaöğretim/P94), taban puan ve nitelik kodu şartlarını resmi ilan bağlantısından kontrol ediniz.", "required_documents": ["KPSS P94 Sonuç Belgesi", "Lise Diploması / e-Devlet Mezuniyet Belgesi", "T.C. Kimlik Kartı"], "source_url": "https://ilan.memurlar.net/ilan/87234/adalet-bakanligi-40-sozlesmeli-personel-alacak.html", "source_label": "Memurlar.net"}, {"id": "mn-2ce946c2c11aa5", "education_level": "belirsiz", "score_type": null, "institution": "Orman Genel Müdürlüğü", "institution_type": "Kamu Kurumu", "position": "76 Sözleşmeli Güvenlik Görevlisi Alımı", "city": "Türkiye Geneli", "quota": 76, "minimum_score": null, "previous_cutoff": null, "qualification_codes": [], "recruitment_type": "sozlesmeli", "has_interview": null, "application_channel": "Belirtilmemiş", "age_min": null, "age_max": null, "license_requirement": null, "gender_requirement": null, "required_certificates": ["ÖGG Kartı"], "published_at": "2026-12-17", "application_deadline": "2026-12-28", "official_url": null, "secondary_url": null, "needs_detail_check": true, "ortaogretim_verified": false, "summary": "Orman Genel Müdürlüğü 76 Sözleşmeli Güvenlik Görevlisi Alacak. Son başvuru tarihi 28 Aralık 2026", "full_requirements": "Bu ilan canlı kaynaktan özet olarak alınmıştır. Kesin mezuniyet (Ortaöğretim/P94), taban puan ve nitelik kodu şartlarını resmi ilan bağlantısından kontrol ediniz.", "required_documents": ["KPSS P94 Sonuç Belgesi", "Lise Diploması / e-Devlet Mezuniyet Belgesi", "T.C. Kimlik Kartı"], "source_url": "https://ilan.memurlar.net/ilan/87224/orman-genel-mudurlugu-76-sozlesmeli-guvenlik-gorevlisi-alacak.html", "source_label": "Memurlar.net"}, {"id": "mn-b6e97c7759e0f8", "education_level": "belirsiz", "score_type": null, "institution": "Türk İşbirliği ve Koordinasyon Ajansı", "institution_type": "Kamu Kurumu", "position": "20 Sözleşmeli Personel Alımı", "city": "Türkiye Geneli", "quota": 20, "minimum_score": null, "previous_cutoff": null, "qualification_codes": [], "recruitment_type": "sozlesmeli", "has_interview": null, "application_channel": "Belirtilmemiş", "age_min": null, "age_max": null, "license_requirement": null, "gender_requirement": null, "required_certificates": [], "published_at": "2026-12-17", "application_deadline": "2026-12-25", "official_url": null, "secondary_url": null, "needs_detail_check": true, "ortaogretim_verified": false, "summary": "Türk İşbirliği ve Koordinasyon Ajansı 20 sözleşmeli personel alacak. Son başvuru tarihi 25 Aralık 2026", "full_requirements": "Bu ilan canlı kaynaktan özet olarak alınmıştır. Kesin mezuniyet (Ortaöğretim/P94), taban puan ve nitelik kodu şartlarını resmi ilan bağlantısından kontrol ediniz.", "required_documents": ["KPSS P94 Sonuç Belgesi", "Lise Diploması / e-Devlet Mezuniyet Belgesi", "T.C. Kimlik Kartı"], "source_url": "https://ilan.memurlar.net/ilan/87211/turk-isbirligi-ve-koordinasyon-ajansi-20-sozlesmeli-personel-alacak.html", "source_label": "Memurlar.net"}, {"id": "mn-33923b78cfd771", "education_level": "belirsiz", "score_type": null, "institution": "Emirdağ Belediyesi", "institution_type": "Belediye", "position": "2 Sözleşmeli Personel Alımı", "city": "Afyonkarahisar", "quota": 2, "minimum_score": null, "previous_cutoff": null, "qualification_codes": [], "recruitment_type": "sozlesmeli", "has_interview": null, "application_channel": "Belirtilmemiş", "age_min": null, "age_max": null, "license_requirement": null, "gender_requirement": null, "required_certificates": [], "published_at": "2026-12-17", "application_deadline": null, "official_url": null, "secondary_url": null, "needs_detail_check": true, "ortaogretim_verified": false, "summary": "Emirdağ Belediyesi 2 Sözleşmeli Personel Alacak", "full_requirements": "Bu ilan canlı kaynaktan özet olarak alınmıştır. Kesin mezuniyet (Ortaöğretim/P94), taban puan ve nitelik kodu şartlarını resmi ilan bağlantısından kontrol ediniz.", "required_documents": ["KPSS P94 Sonuç Belgesi", "Lise Diploması / e-Devlet Mezuniyet Belgesi", "T.C. Kimlik Kartı"], "source_url": "https://ilan.memurlar.net/ilan/87268/emirdag-belediyesi-2-sozlesmeli-personel-alacak.html", "source_label": "Memurlar.net"}, {"id": "mn-26c98b0052f23a", "education_level": "belirsiz", "score_type": null, "institution": "Hacettepe Üniversitesi", "institution_type": "Üniversite", "position": "3 Sözleşmeli Personel Alımı", "city": "Ankara", "quota": 3, "minimum_score": null, "previous_cutoff": null, "qualification_codes": [], "recruitment_type": "sozlesmeli", "has_interview": null, "application_channel": "Belirtilmemiş", "age_min": null, "age_max": null, "license_requirement": null, "gender_requirement": null, "required_certificates": [], "published_at": "2026-12-17", "application_deadline": null, "official_url": null, "secondary_url": null, "needs_detail_check": true, "ortaogretim_verified": false, "summary": "Hacettepe Üniversitesi 3 Sözleşmeli Personel Alacak", "full_requirements": "Bu ilan canlı kaynaktan özet olarak alınmıştır. Kesin mezuniyet (Ortaöğretim/P94), taban puan ve nitelik kodu şartlarını resmi ilan bağlantısından kontrol ediniz.", "required_documents": ["KPSS P94 Sonuç Belgesi", "Lise Diploması / e-Devlet Mezuniyet Belgesi", "T.C. Kimlik Kartı"], "source_url": "https://ilan.memurlar.net/ilan/87236/hacettepe-universitesi-3-sozlesmeli-personel-alacak.html", "source_label": "Memurlar.net"}, {"id": "mn-fe36adc3a6157f", "education_level": "belirsiz", "score_type": null, "institution": "Bozköy Belediyesi", "institution_type": "Belediye", "position": "1 Zabıta Memuru Alımı", "city": "Niğde", "quota": 1, "minimum_score": null, "previous_cutoff": null, "qualification_codes": [], "recruitment_type": "sozlesmeli", "has_interview": null, "application_channel": "Belirtilmemiş", "age_min": null, "age_max": null, "license_requirement": null, "gender_requirement": null, "required_certificates": [], "published_at": "2026-12-17", "application_deadline": null, "official_url": null, "secondary_url": null, "needs_detail_check": true, "ortaogretim_verified": false, "summary": "Bozköy Belediyesi 1 Zabıta Memuru Alacak", "full_requirements": "Bu ilan canlı kaynaktan özet olarak alınmıştır. Kesin mezuniyet (Ortaöğretim/P94), taban puan ve nitelik kodu şartlarını resmi ilan bağlantısından kontrol ediniz.", "required_documents": ["KPSS P94 Sonuç Belgesi", "Lise Diploması / e-Devlet Mezuniyet Belgesi", "T.C. Kimlik Kartı"], "source_url": "https://ilan.memurlar.net/ilan/87196/bozkoy-belediyesi-1-zabita-memuru-alacak.html", "source_label": "Memurlar.net"}, {"id": "mn-32fbd811ee4932", "education_level": "belirsiz", "score_type": null, "institution": "Safranbolu Belediyesi", "institution_type": "Belediye", "position": "1 Sözleşmeli Alımı", "city": "Karabük", "quota": 1, "minimum_score": null, "previous_cutoff": null, "qualification_codes": [], "recruitment_type": "sozlesmeli", "has_interview": null, "application_channel": "Belirtilmemiş", "age_min": null, "age_max": null, "license_requirement": null, "gender_requirement": null, "required_certificates": [], "published_at": "2026-12-17", "application_deadline": null, "official_url": null, "secondary_url": null, "needs_detail_check": true, "ortaogretim_verified": false, "summary": "Safranbolu Belediyesi 1 Sözleşmeli Alacak", "full_requirements": "Bu ilan canlı kaynaktan özet olarak alınmıştır. Kesin mezuniyet (Ortaöğretim/P94), taban puan ve nitelik kodu şartlarını resmi ilan bağlantısından kontrol ediniz.", "required_documents": ["KPSS P94 Sonuç Belgesi", "Lise Diploması / e-Devlet Mezuniyet Belgesi", "T.C. Kimlik Kartı"], "source_url": "https://ilan.memurlar.net/ilan/87173/safranbolu-belediyesi-1-sozlesmeli-alacak.html", "source_label": "Memurlar.net"}]};
const FALLBACK_CODES = {"2001": {"title": "Herhangi bir ortaöğretim kurumundan mezun olmak", "detail": "Genel lise, Anadolu lisesi, fen lisesi, meslek lisesi veya imam hatip lisesi dahil tüm ortaöğretim mezunları bu kodla başvurabilir."}, "2023": {"title": "Elektrik-Elektronik Teknolojisi Alanı mezunları", "detail": "Ortaöğretim kurumlarının Elektrik-Elektronik Teknolojisi alanı ve ilgili dallarından mezun olmak."}, "2029": {"title": "Bilişim Teknolojileri Alanı mezunları", "detail": "Ortaöğretim kurumlarının Bilişim Teknolojileri alanı ve dallarından mezun olmak."}, "2049": {"title": "İnşaat Teknolojisi Alanı mezunları", "detail": "Ortaöğretim kurumlarının İnşaat Teknolojisi alanı ve dallarından mezun olmak."}, "2061": {"title": "Makine Teknolojisi Alanı mezunları", "detail": "Ortaöğretim kurumlarının Makine Teknolojisi alanı ve dallarından mezun olmak."}, "2111": {"title": "Hemşirelik / Sağlık Hizmetleri Alanı mezunları", "detail": "Ortaöğretim kurumlarının ilgili sağlık hizmetleri veya hemşirelik dallarından mezun olmak."}, "6205": {"title": "Sürücü / Teknik saha özel şartı", "detail": "Kurum tarafından belirlenen teknik destek veya sürücülük nitelik koşulunu taşımak."}, "6225": {"title": "MEB Onaylı Bilgisayar İşletmeni Sertifikası", "detail": "M.E.B. onaylı bilgisayar işletmeni sertifikasına sahip olmak ya da öğrenimi sırasında bilgisayar dersi aldığını transkriptle belgelemek."}, "6506": {"title": "B sınıfı sürücü belgesine sahip olmak", "detail": "Son başvuru tarihi itibarıyla geçerli en az B sınıfı sürücü belgesine sahip olmak."}, "6519": {"title": "Sürücü belgesi ve aktif araç kullanım şartı", "detail": "İlanda belirtilen sınıf (B, C, D vb.) sürücü belgesine ve varsa gerekli deneyim süresine sahip olmak."}, "6551": {"title": "Özel Güvenlik Görevlisi (ÖGG) Kimlik Kartı", "detail": "5188 sayılı kanun kapsamında geçerlilik süresi dolmamış silahlı/silahsız özel güvenlik kimlik kartına sahip olmak."}, "7225": {"title": "Güvenlik tahkikatı olumlu sonuçlanmak", "detail": "Atama öncesinde yürütülen güvenlik soruşturması ve arşiv araştırmasının olumlu sonuçlanması."}, "7300": {"title": "Vardiyalı çalışmaya engel durumu olmamak", "detail": "Kurumun ihtiyaçları doğrultusunda gece ve gündüz vardiyalı çalışma düzenine uygun olmak."}, "7322": {"title": "Fiziki yeterlilik ve boy-kilo şartı", "detail": "İlgili yönetmelikte belirtilen boy, kilo ve fiziki yeterlilik standartlarını karşılamak."}};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return structuredClone(fallback);
    const parsed = JSON.parse(raw);
    if (typeof fallback === "object" && fallback !== null && !Array.isArray(fallback)) {
      return { ...structuredClone(fallback), ...parsed };
    }
    return parsed;
  } catch {
    return structuredClone(fallback);
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error("Storage write error:", err);
  }
}

const state = {
  view: "listings",
  boardStatus: "all",
  meta: { updated_at: null, is_sample: true, source_note: "" },
  listings: [],
  codesDict: {},
  profile: readStorage(STORAGE_KEYS.profile, DEFAULT_PROFILE),
  filters: readStorage(STORAGE_KEYS.filters, DEFAULT_FILTERS),
  tracking: readStorage(STORAGE_KEYS.tracking, {}),
  hidden: readStorage(STORAGE_KEYS.hidden, []),
  notes: readStorage(STORAGE_KEYS.notes, {}),
  checklists: readStorage(STORAGE_KEYS.checklists, {}),
  prefs: readStorage(STORAGE_KEYS.prefs, { suitable: false, cities: false, urgent: true }),
  search: "",
  sort: "match",
  deferredPrompt: null,
  welcomeStep: 0
};

const $ = (id) => document.getElementById(id);

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[ch]);
}

function safeHttpUrl(value) {
  if (typeof value !== "string" || !value.trim()) return "";
  try {
    const url = new URL(value);
    if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) return "";
    return url.href;
  } catch {
    return "";
  }
}

function listingDestination(item) {
  const officialUrl = safeHttpUrl(item.official_url);
  if (officialUrl) {
    const host = new URL(officialUrl).hostname.toLowerCase();
    if (host === "ilan.memurlar.net" || host.endsWith(".memurlar.net")) {
      return { url: officialUrl, label: "Kaynak özeti ↗" };
    }
    return { url: officialUrl, label: "Resmi ilana git ↗" };
  }

  const sourceUrl = safeHttpUrl(item.source_url);
  return sourceUrl ? { url: sourceUrl, label: "Kaynak özeti ↗" } : null;
}

function applicationChannelLabel(item) {
  if (item.application_channel === "Belirtilmemiş" || item.application_channel === "Memurlar.net") {
    return "Kanal ilanda kontrol edilmeli";
  }
  return item.application_channel || "Kanal ilanda kontrol edilmeli";
}

function formatScore(val) {
  if (val === null || val === undefined || Number.isNaN(Number(val))) return "-";
  return Number(val).toLocaleString("tr-TR", { minimumFractionDigits: 1, maximumFractionDigits: 2 });
}

function parseCodes(input) {
  return String(input || "")
    .split(/[\s,;]+/)
    .map((c) => c.trim())
    .filter(Boolean);
}

function daysLeft(deadline) {
  if (!deadline) return null;
  const parsed = new Date(`${deadline}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.ceil((parsed - today) / 86400000);
}

function isUrgent(item) {
  const d = daysLeft(item.application_deadline);
  return d !== null && d >= 0 && d <= 3;
}

function isNew(item) {
  if (!item.published_at) return false;
  const pub = new Date(`${item.published_at}T00:00:00`);
  if (Number.isNaN(pub.getTime())) return false;
  const diffDays = (Date.now() - pub.getTime()) / 86400000;
  return diffDays >= -1 && diffDays <= 2.5;
}

function formatDate(dateStr) {
  if (!dateStr) return "İlan metninde";
  const parsed = new Date(dateStr.includes("T") ? dateStr : `${dateStr}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return escapeHtml(dateStr);
  return new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "short", year: "numeric" }).format(parsed);
}

function deadlineLabel(item) {
  const d = daysLeft(item.application_deadline);
  if (d === null) return { text: "Tarih detayda", cls: "deadline-normal" };
  if (d < 0) return { text: "Süresi doldu", cls: "deadline-expired" };
  if (d === 0) return { text: "Bugün son!", cls: "deadline-urgent" };
  if (d <= 3) return { text: `Son ${d} gün`, cls: "deadline-urgent" };
  return { text: `${d} gün`, cls: "deadline-normal" };
}

function recruitmentLabel(type) {
  return ({
    merkezi: "Merkezi Atama (ÖSYM)",
    sozlesmeli: "Sözleşmeli / Açıktan (4/B)",
    isci: "İŞKUR Sürekli İşçi"
  })[type] || "Kamu Alımı";
}

function toast(message) {
  const el = $("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("show"), 2700);
}

function licenseSatisfies(userLicense, requiredLicense) {
  if (!requiredLicense) return true;
  if (!userLicense) return null;
  const covered = LICENSE_INCLUDES[userLicense] || [userLicense];
  return covered.includes(requiredLicense);
}

function evaluateFit(item) {
  const score = Number(state.profile.score);
  const userCodes = (state.profile.codes || ["2001"]).map(String);
  const itemCodes = (item.qualification_codes || []).map(String);
  const eduCodes = itemCodes.filter((c) => /^2\d{3}$/.test(c));

  // 1. Nitelik kodu (eğitim kodu) kontrolü
  if (eduCodes.length > 0 && !eduCodes.some((c) => userCodes.includes(c))) {
    return {
      level: "bad",
      rank: 3,
      label: "Uyumsuz",
      reason: `Farklı nitelik kodu (${eduCodes.join(", ")})`
    };
  }

  // 2. Asgari KPSS baraj puanı kontrolü
  if (item.minimum_score !== null && item.minimum_score !== undefined && !Number.isNaN(Number(item.minimum_score))) {
    const minScore = Number(item.minimum_score);
    if (score < minScore) {
      return {
        level: "bad",
        rank: 3,
        label: "Uyumsuz",
        reason: `Taban puanın ${formatScore(minScore - score)} altında`
      };
    }
  }

  // 3. Cinsiyet kontrolü (yalnızca profilde doldurulduysa)
  if (item.gender_requirement && state.profile.gender && item.gender_requirement !== state.profile.gender) {
    return {
      level: "bad",
      rank: 3,
      label: "Uyumsuz",
      reason: `Yalnızca ${item.gender_requirement} adaylar`
    };
  }

  // 4. Yaş kontrolü (yalnızca profilde doldurulduysa)
  const userAge = state.profile.age ? Number(state.profile.age) : null;
  if (userAge) {
    if (item.age_min && userAge < item.age_min) {
      return { level: "bad", rank: 3, label: "Uyumsuz", reason: `En az ${item.age_min} yaş şartı` };
    }
    if (item.age_max && userAge > item.age_max) {
      return { level: "bad", rank: 3, label: "Uyumsuz", reason: `En fazla ${item.age_max} yaş şartı` };
    }
  }

  // 5. Özel belge kontrolü (ÖGG, 6225 vb.) - eksikse öncelikli sebep
  const reqCerts = item.required_certificates || [];
  const userCerts = state.profile.certificates || [];
  const missingCert = reqCerts.find((certificate) => !userCerts.includes(certificate));
  if (missingCert) {
    return {
      level: "risk",
      rank: 2,
      label: "Sınırda / Riskli",
      reason: `Eksik belge: ${missingCert}`
    };
  }

  // 6. Ehliyet kontrolü (ilan ehliyet istiyorsa boş profilde de uyar)
  if (item.license_requirement) {
    const licCheck = licenseSatisfies(state.profile.license, item.license_requirement);
    if (licCheck === false) {
      return {
        level: "bad",
        rank: 3,
        label: "Uyumsuz",
        reason: `${item.license_requirement} sınıfı ehliyet gerekli`
      };
    }
    if (licCheck === null) {
      return {
        level: "risk",
        rank: 2,
        label: "Sınırda / Riskli",
        reason: `${item.license_requirement} ehliyet gerekli`
      };
    }
  }

  // 7. Geçen dönem taban puanı gerçekçi kıyaslama
  if (item.previous_cutoff !== null && item.previous_cutoff !== undefined) {
    const prev = Number(item.previous_cutoff);
    if (score < prev) {
      return {
        level: "risk",
        rank: 2,
        label: "Sınırda / Riskli",
        reason: `Geçen dönemin ${formatScore(prev - score)} puan altında`
      };
    }
    if (score - prev <= 1.5) {
      return {
        level: "risk",
        rank: 2,
        label: "Sınırda / Riskli",
        reason: "Geçen dönem tabanına yakın"
      };
    }
  }

  // 8. Canlı kaynak özetinde P94/puan/kod yoksa dürüstçe detay kontrolüne yönlendir
  if (item.ortaogretim_verified === false) {
    return {
      level: "info",
      rank: 1.5,
      label: "P94 doğrulanmadı",
      reason: "Ortaöğretim/P94 şartını resmi ilanda kontrol et"
    };
  }

  const hasScoreRule = item.minimum_score !== null && item.minimum_score !== undefined;
  const hasCodeRule = eduCodes.length > 0;
  if (item.needs_detail_check || (!hasScoreRule && !hasCodeRule)) {
    return {
      level: "info",
      rank: 1.5,
      label: "Koşullar detayda",
      reason: "Puan ve nitelik kodunu ilanda kontrol et"
    };
  }

  return { level: "good", rank: 1, label: "Tam uyumlu", reason: "" };
}

function scoreMessage(item) {
  const userScore = Number(state.profile.score);
  const min = item.minimum_score !== null && item.minimum_score !== undefined ? Number(item.minimum_score) : null;
  const prev = item.previous_cutoff !== null && item.previous_cutoff !== undefined ? Number(item.previous_cutoff) : null;

  if (min === null && prev === null) return "Taban puan resmi ilan metninden kontrol edilmeli";
  if (min !== null && userScore < min) {
    return `Barajın ${formatScore(min - userScore)} puan altında (Taban ${formatScore(min)})`;
  }
  if (prev !== null) {
    const diff = userScore - prev;
    if (diff < 0) return `Barajı geçiyor · Geçen dönemin ${formatScore(Math.abs(diff))} puan altında`;
    return `Barajı geçiyor · Geçen dönemi ${formatScore(diff)} puan geçiyor`;
  }
  return `Barajı ${formatScore(userScore - min)} puan geçiyor (Taban ${formatScore(min)})`;
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  writeStorage(STORAGE_KEYS.theme, theme);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.content = theme === "dark" ? "#0b1120" : "#0f172a";
}

function renderProfileSummary() {
  const codes = (state.profile.codes || ["2001"]).join(", ");
  const cityPart = state.profile.cities?.length ? ` · ${state.profile.cities.slice(0, 2).join(", ")}${state.profile.cities.length > 2 ? " +" + (state.profile.cities.length - 2) : ""}` : "";
  $("profileSummary").textContent = `P94 ${formatScore(state.profile.score)} · Kod ${codes}${cityPart}`;

  const cityChips = $("profileCityChips");
  cityChips.innerHTML = (state.profile.cities || []).map((city) => `
    <button class="quick-chip ${state.filters.quickCity === city ? "active" : ""}" type="button" data-quick="city" data-value="${escapeHtml(city)}">${escapeHtml(city)}</button>
  `).join("");
}

function getAllCities() {
  const set = new Set(state.listings.map((i) => i.city).filter(Boolean));
  (state.profile.cities || []).forEach((c) => set.add(c));
  return [...set].sort((a, b) => a.localeCompare(b, "tr"));
}

function renderCityOptions() {
  const cities = getAllCities();
  const profileCities = state.profile.cities || [];
  $("profileCityOptions").innerHTML = cities.map((city, idx) => `
    <label class="check-option"><input type="checkbox" name="profileCity" value="${escapeHtml(city)}" id="pCity-${idx}" ${profileCities.includes(city) ? "checked" : ""}>${escapeHtml(city)}</label>
  `).join("");

  $("welcomeCityOptions").innerHTML = cities.map((city, idx) => `
    <label class="check-option"><input type="checkbox" name="welcomeCity" value="${escapeHtml(city)}" id="wCity-${idx}" ${profileCities.includes(city) ? "checked" : ""}>${escapeHtml(city)}</label>
  `).join("");

  const showSearch = cities.length > 10;
  $("profileCitySearch").hidden = !showSearch;
  $("filterCitySearch").hidden = !showSearch;
  syncFilterCityOptions();
}

function syncFilterCityOptions() {
  const cities = getAllCities();
  const allTurkey = Boolean(state.filters.allTurkey);
  $("filterAllTurkey").checked = allTurkey;
  $("filterCityOptions").innerHTML = cities.map((city, idx) => `
    <label class="check-option ${allTurkey ? "disabled" : ""}">
      <input type="checkbox" name="filterCity" value="${escapeHtml(city)}" id="fCity-${idx}" ${state.filters.cities.includes(city) ? "checked" : ""} ${allTurkey ? "disabled" : ""}>
      ${escapeHtml(city)}
    </label>
  `).join("");
}

function populateProfileForm() {
  $("profileScore").value = state.profile.score;
  $("profileCodes").value = (state.profile.codes || ["2001"]).join(", ");
  $("profileAge").value = state.profile.age || "";
  $("profileLicense").value = state.profile.license || "";
  $("profileGender").value = state.profile.gender || "";
  document.querySelectorAll('input[name="profileCertificate"]').forEach((cb) => {
    cb.checked = (state.profile.certificates || []).includes(cb.value);
  });
  $("prefSuitable").checked = Boolean(state.prefs.suitable);
  $("prefCities").checked = Boolean(state.prefs.cities);
  $("prefUrgent").checked = state.prefs.urgent !== false;
}

function getFilteredListings() {
  const q = state.search.trim().toLocaleLowerCase("tr");
  const f = state.filters;

  const list = state.listings.filter((item) => {
    if (state.hidden.includes(item.id)) return false;

    if (q) {
      const haystack = `${item.institution} ${item.position} ${item.city} ${(item.qualification_codes || []).join(" ")} ${item.application_channel}`.toLocaleLowerCase("tr");
      if (!haystack.includes(q)) return false;
    }

    if (f.quickSuitable && !["good", "info"].includes(evaluateFit(item).level)) return false;
    if (f.quickUrgent && !isUrgent(item)) return false;
    if (f.quickNew && !isNew(item)) return false;
    if (f.quickCity && item.city !== f.quickCity) return false;

    if (!f.allTurkey && f.cities.length > 0 && !f.cities.includes(item.city)) return false;
    if (f.recruitments.length > 0 && !f.recruitments.includes(item.recruitment_type)) return false;
    if (f.interviewless && item.has_interview !== false) return false;
    if (f.channels.length > 0 && !f.channels.includes(item.application_channel)) return false;

    if (f.institutionType) {
      const target = f.institutionType.toLocaleLowerCase("tr");
      const instType = (item.institution_type || "").toLocaleLowerCase("tr");
      const instName = (item.institution || "").toLocaleLowerCase("tr");
      const matchBakanlik = target === "bakanlık" && (instType.includes("bakanlık") || instName.includes("bakanlığı"));
      if (!matchBakanlik && !instType.includes(target)) return false;
    }

    if (f.deadline) {
      const d = daysLeft(item.application_deadline);
      if (d === null || d < 0 || d > Number(f.deadline)) return false;
    }

    return true;
  });

  list.sort((a, b) => {
    if (state.sort === "match") {
      const fa = evaluateFit(a).rank;
      const fb = evaluateFit(b).rank;
      if (fa !== fb) return fa - fb;
      return (a.minimum_score ?? 999) - (b.minimum_score ?? 999);
    }
    if (state.sort === "deadline") {
      const da = daysLeft(a.application_deadline);
      const db = daysLeft(b.application_deadline);
      return (da === null ? 9999 : da) - (db === null ? 9999 : db);
    }
    if (state.sort === "newest") {
      return String(b.published_at || "").localeCompare(String(a.published_at || ""));
    }
    if (state.sort === "quota") {
      return (Number(b.quota) || 0) - (Number(a.quota) || 0);
    }
    if (state.sort === "score") {
      return (Number(a.minimum_score) || 999) - (Number(b.minimum_score) || 999);
    }
    return 0;
  });

  return list;
}

function renderListingCard(item, inTracking = false) {
  const fit = evaluateFit(item);
  const dl = deadlineLabel(item);
  const watched = Boolean(state.tracking[item.id]);
  const destination = listingDestination(item);
  const userScore = Math.max(0, Math.min(100, Number(state.profile.score) || 0));
  const minScore = item.minimum_score !== null && item.minimum_score !== undefined ? Number(item.minimum_score) : null;
  const prevScore = item.previous_cutoff !== null && item.previous_cutoff !== undefined ? Number(item.previous_cutoff) : null;
  const belowMin = minScore !== null && userScore < minScore;

  const badges = [];
  if (isUrgent(item)) badges.push('<span class="badge badge-urgent">ACİL</span>');
  if (isNew(item)) badges.push('<span class="badge badge-new">YENİ</span>');

  const codesHtml = (item.qualification_codes || []).map((code) => `
    <button class="code-link" type="button" data-action="code" data-code="${escapeHtml(code)}">Nitelik ${escapeHtml(code)} ⓘ</button>
  `).join("");

  let trackingFooter = "";
  if (inTracking) {
    const currentStatus = state.tracking[item.id] || "İncelenecek";
    const docs = item.required_documents || [];
    const checkedMap = state.checklists[item.id] || {};
    const doneCount = docs.filter((_, idx) => checkedMap[idx]).length;
    trackingFooter = `
      <div class="tracking-card-footer">
        <select class="status-select" data-action="status" data-id="${escapeHtml(item.id)}" aria-label="Başvuru durumu">
          <option value="İncelenecek" ${currentStatus === "İncelenecek" ? "selected" : ""}>İncelenecek</option>
          <option value="Başvuruldu" ${currentStatus === "Başvuruldu" ? "selected" : ""}>Başvuruldu</option>
          <option value="Mülakat-Sonuç" ${currentStatus === "Mülakat-Sonuç" ? "selected" : ""}>Mülakat / Sonuç</option>
        </select>
        <span class="muted small">${docs.length ? `Evrak: ${doneCount}/${docs.length}` : "Detaydan not ekle"}</span>
      </div>
    `;
  }

  return `
    <article class="listing-card ${fit.level === "bad" ? "fit-card-bad" : ""}" data-listing-card="${escapeHtml(item.id)}">
      <div class="card-topline">
        <div class="badges">${badges.join("")}</div>
        <span class="deadline-badge ${dl.cls}">${escapeHtml(dl.text)}</span>
      </div>
      <h3 class="card-title">${escapeHtml(item.position)}</h3>
      <p class="institution">${escapeHtml(item.institution)}</p>
      <div class="card-meta">
        <span>${escapeHtml(item.city || "Belirtilmemiş")}</span>
        <span>·</span>
        <span>${item.quota ? `${escapeHtml(item.quota)} kişilik alım` : "Kontenjan detayda"}</span>
      </div>
      <div class="card-badges">
        <span class="channel-badge">${escapeHtml(applicationChannelLabel(item))}</span>
        <span class="interview-badge ${item.has_interview === true ? "has-interview" : (item.has_interview === false ? "no-interview" : "unknown-interview")}">${item.has_interview === true ? "Mülakatlı" : (item.has_interview === false ? "Mülakatsız" : "Sınav durumu detayda")}</span>
      </div>
      <span class="fit-label fit-${fit.level}">
        ${escapeHtml(fit.label)}
        ${fit.reason ? `<span class="fit-reason">${escapeHtml(fit.reason)}</span>` : ""}
      </span>
      <div class="score-comparison">
        ${(minScore !== null || prevScore !== null) ? `
          <div class="score-track" role="img" aria-label="Puan kıyaslama çubuğu">
            <span class="score-fill ${belowMin ? "below" : ""}" style="width:${userScore}%"></span>
            ${minScore !== null ? `<span class="score-marker score-marker-minimum" style="left:${minScore}%" title="Taban puan: ${formatScore(minScore)}"></span>` : ""}
            ${prevScore !== null ? `<span class="score-marker score-marker-previous" style="left:${prevScore}%" title="Geçen dönem: ${formatScore(prevScore)}"></span>` : ""}
          </div>
        ` : ""}
        <p class="score-message">${escapeHtml(scoreMessage(item))}</p>
      </div>
      ${codesHtml ? `<div class="code-list">${codesHtml}</div>` : ""}
      <div class="card-actions">
        <button class="button button-quiet button-small" type="button" data-action="detail" data-id="${escapeHtml(item.id)}">Detay</button>
        ${destination
          ? `<a class="button button-primary button-small" href="${escapeHtml(destination.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(destination.label)}</a>`
          : '<span class="button button-quiet button-small" aria-disabled="true">Bağlantı yok</span>'}
        <button class="compact-icon-button ${watched ? "active" : ""}" type="button" data-action="watch" data-id="${escapeHtml(item.id)}" aria-label="${watched ? "Takipten çıkar" : "Takibe al"}" title="${watched ? "Takipten çıkar" : "Takibe al"}" aria-pressed="${watched}">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-3.5L6 21z"></path></svg>
        </button>
        <button class="compact-icon-button" type="button" data-action="hide" data-id="${escapeHtml(item.id)}" aria-label="İlanı gizle" title="İlgilenmiyorum / Gizle">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"></path><path d="M10.6 10.6a2 2 0 0 0 2.8 2.8"></path><path d="M9.9 5.2A10.7 10.7 0 0 1 12 5c5.5 0 9 7 9 7a14.8 14.8 0 0 1-3.1 3.9"></path><path d="M6.2 6.2C3.9 7.8 3 12 3 12s3.5 7 9 7a10.7 10.7 0 0 0 2.1-.2"></path></svg>
        </button>
      </div>
      ${trackingFooter}
    </article>
  `;
}

function renderActiveFilters() {
  const f = state.filters;
  const pills = [];
  if (!f.allTurkey && f.cities.length) pills.push([`Şehir: ${f.cities.join(", ")}`, "cities"]);
  if (f.recruitments.length) pills.push([`Alım: ${f.recruitments.map(recruitmentLabel).join(", ")}`, "recruitments"]);
  if (f.interviewless) pills.push(["Mülakatsız", "interviewless"]);
  if (f.channels.length) pills.push([`Kanal: ${f.channels.join(", ")}`, "channels"]);
  if (f.institutionType) pills.push([`Kurum: ${f.institutionType}`, "institutionType"]);
  if (f.deadline) pills.push([`Son ${f.deadline} gün`, "deadline"]);

  const countEl = $("activeFilterCount");
  countEl.hidden = pills.length === 0;
  countEl.textContent = String(pills.length);

  $("activeFilters").innerHTML = pills.map(([label, key]) => `
    <span class="filter-pill">${escapeHtml(label)}<button type="button" data-clear-filter="${key}" aria-label="Filtreyi kaldır">×</button></span>
  `).join("");

  document.querySelectorAll(".quick-chip").forEach((chip) => {
    const q = chip.dataset.quick;
    const val = chip.dataset.value || "";
    let active = false;
    if (q === "suitable") active = f.quickSuitable;
    if (q === "urgent") active = f.quickUrgent;
    if (q === "interviewless") active = f.interviewless;
    if (q === "new") active = f.quickNew;
    if (q === "channel") active = f.channels.includes(val);
    if (q === "city") active = f.quickCity === val;
    chip.classList.toggle("active", Boolean(active));
  });
}

function renderListings() {
  const filtered = getFilteredListings();
  const grid = $("listingGrid");
  grid.setAttribute("aria-busy", "false");
  $("resultCount").textContent = `${filtered.length} ilan`;

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="empty-state">
        <strong>Bu ölçütlerle eşleşen ilan bulunamadı</strong>
        <span>Filtreleri gevşetebilir veya Profil sekmesinden gizlediğiniz ilanları geri getirebilirsiniz.</span>
      </div>
    `;
  } else {
    grid.innerHTML = filtered.map((item) => renderListingCard(item, false)).join("");
  }

  $("paginationNote").textContent = `${filtered.length} / ${state.listings.length} ilan gösteriliyor`;
  renderActiveFilters();
}

function renderTracking() {
  const trackedIds = Object.keys(state.tracking);
  const trackedItems = state.listings.filter((item) => trackedIds.includes(item.id));
  const filtered = state.boardStatus === "all"
    ? trackedItems
    : trackedItems.filter((item) => state.tracking[item.id] === state.boardStatus);

  $("trackingCount").textContent = `${trackedItems.length} takipte`;
  const badge = $("watchCount");
  badge.hidden = trackedItems.length === 0;
  badge.textContent = String(trackedItems.length);

  const grid = $("trackingGrid");
  if (!filtered.length) {
    grid.innerHTML = `
      <div class="tracking-empty">
        <strong>Takibine henüz ilan eklemedin</strong>
        <span>İlan kartındaki yer imi simgesiyle bir ilanı başvuru panona ekleyebilirsin.</span>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map((item) => renderListingCard(item, true)).join("");
}

function renderHiddenList() {
  const hiddenItems = state.listings.filter((i) => state.hidden.includes(i.id));
  $("hiddenCount").textContent = hiddenItems.length ? `${hiddenItems.length} ilan` : "";
  const container = $("hiddenListingList");
  if (!hiddenItems.length) {
    container.innerHTML = '<p class="muted small">Gizlediğiniz ilan bulunmuyor.</p>';
    return;
  }
  container.innerHTML = hiddenItems.map((item) => `
    <div class="hidden-row">
      <div><strong>${escapeHtml(item.position)}</strong><div class="muted small">${escapeHtml(item.institution)} · ${escapeHtml(item.city)}</div></div>
      <button class="button button-quiet button-small" type="button" data-unhide="${escapeHtml(item.id)}">Geri al</button>
    </div>
  `).join("");
}

function renderNotifications() {
  const alerts = [];
  state.listings.forEach((item) => {
    if (state.hidden.includes(item.id)) return;
    if (state.prefs.suitable && !["good", "info"].includes(evaluateFit(item).level)) return;
    if (state.prefs.cities && state.profile.cities.length && !state.profile.cities.includes(item.city)) return;
    const dl = deadlineLabel(item);
    if (isUrgent(item) && (state.prefs.urgent || state.tracking[item.id])) {
      alerts.push({ id: item.id, title: `Acil · ${item.position}`, sub: `${item.institution} · ${item.city} · ${dl.text}` });
    } else if (isNew(item)) {
      alerts.push({ id: item.id, title: `Yeni ilan · ${item.position}`, sub: `${item.institution} · ${item.city} · ${dl.text}` });
    }
  });

  $("notificationDot").hidden = alerts.length === 0;
  const list = $("notificationList");
  if (!alerts.length) {
    list.innerHTML = '<p class="muted small">Tercihlerinize uyan yeni veya acil bildirim bulunmuyor.</p>';
    return;
  }
  list.innerHTML = alerts.map((a) => `
    <button class="notification-item" type="button" data-action="detail" data-id="${escapeHtml(a.id)}">
      <strong>${escapeHtml(a.title)}</strong>
      <span>${escapeHtml(a.sub)}</span>
    </button>
  `).join("");
}

function openDetail(id) {
  const item = state.listings.find((l) => l.id === id);
  if (!item) return;

  const fit = evaluateFit(item);
  const destination = listingDestination(item);
  const secondaryUrl = safeHttpUrl(item.secondary_url);
  const docs = item.required_documents || ["KPSS Sonuç Belgesi", "Mezuniyet Belgesi", "Kimlik Kartı"];
  const checkedMap = state.checklists[id] || {};
  const noteVal = state.notes[id] || "";
  const watched = Boolean(state.tracking[id]);

  $("detailTitle").textContent = item.position;
  $("detailContent").innerHTML = `
    <div>
      <p class="institution" style="margin:0 0 6px">${escapeHtml(item.institution)}</p>
      <span class="fit-label fit-${fit.level}">
        ${escapeHtml(fit.label)}
        ${fit.reason ? `<span class="fit-reason">${escapeHtml(fit.reason)}</span>` : ""}
      </span>
    </div>
    <div class="detail-meta-grid">
      <div class="detail-meta-item"><strong>Şehir / Kontenjan</strong>${escapeHtml(item.city || "Belirtilmemiş")} · ${item.quota ? `${item.quota} kişi` : "Detayda"}</div>
      <div class="detail-meta-item"><strong>Son Başvuru</strong>${formatDate(item.application_deadline)}</div>
      <div class="detail-meta-item"><strong>Başvuru Kanalı</strong>${escapeHtml(applicationChannelLabel(item))}</div>
      <div class="detail-meta-item"><strong>Kayıt Kaynağı</strong>${escapeHtml(item.source_label || item.application_channel || "Belirtilmemiş")}</div>
      <div class="detail-meta-item"><strong>Alım Türü / Mülakat</strong>${escapeHtml(recruitmentLabel(item.recruitment_type))} · ${item.has_interview === true ? "Mülakatlı" : (item.has_interview === false ? "Mülakatsız" : "İlanda belirtilir")}</div>
      <div class="detail-meta-item"><strong>KPSS Taban / Geçen Dönem</strong>${formatScore(item.minimum_score)} / ${item.previous_cutoff ? formatScore(item.previous_cutoff) : "Yok"}</div>
      <div class="detail-meta-item"><strong>Yaş / Ehliyet</strong>${item.age_min || item.age_max ? `${item.age_min || 18}-${item.age_max || "sınırsız"}` : "Genel şart"} · ${escapeHtml(item.license_requirement || "Gerekmiyor")}</div>
    </div>
    <div class="detail-block">
      <h3>Özet</h3>
      <p class="detail-text">${escapeHtml(item.summary || "Özet bulunmuyor.")}</p>
    </div>
    <div class="detail-block">
      <h3>Başvuru Şartları</h3>
      <p class="detail-text">${escapeHtml(item.full_requirements || "Resmi ilan metnini inceleyiniz.")}</p>
      ${secondaryUrl ? `<p style="margin:8px 0 0"><a class="secondary-source-link" href="${escapeHtml(secondaryUrl)}" target="_blank" rel="noopener noreferrer">Ek özet kaynağına git ↗</a></p>` : ""}
    </div>
    <div class="detail-block">
      <h3>Evrak Kontrol Listesi</h3>
      <p class="muted small">Bu liste yardımcı amaçlıdır; kesin evrak koşullarını resmi ilan metninden doğrulayın.</p>
      <div class="checklist">
        ${docs.map((doc, idx) => `
          <label class="check-option">
            <input type="checkbox" data-doc-id="${escapeHtml(id)}" data-doc-idx="${idx}" ${checkedMap[idx] ? "checked" : ""}>
            <span>${escapeHtml(doc)}</span>
          </label>
        `).join("")}
      </div>
    </div>
    <div class="detail-block">
      <h3>Kişisel Notum</h3>
      <textarea class="note-area" id="detailNote" data-note-id="${escapeHtml(id)}" placeholder="Başvuru numaranı, eksik belgelerini veya hatırlatma notunu yaz...">${escapeHtml(noteVal)}</textarea>
    </div>
  `;

  $("detailActions").innerHTML = `
    ${destination
      ? `<a class="button button-primary" href="${escapeHtml(destination.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(destination.label)}</a>`
      : '<span class="button button-quiet" aria-disabled="true">Bağlantı yok</span>'}
    <button class="button button-quiet" type="button" id="detailShareBtn">Paylaş</button>
    <button class="compact-icon-button ${watched ? "active" : ""}" type="button" id="detailWatchBtn" aria-label="Takibe al" title="${watched ? "Takipten çıkar" : "Takibe al"}">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-3.5L6 21z"></path></svg>
    </button>
  `;

  $("detailShareBtn").onclick = async () => {
    const text = `${item.institution} — ${item.position} (${item.city}) | Son başvuru: ${formatDate(item.application_deadline)}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: item.position, text, ...(destination ? { url: destination.url } : {}) });
        return;
      } catch {}
    }
    try {
      await navigator.clipboard.writeText(destination ? `${text}\n${destination.url}` : text);
      toast("İlan özeti panoya kopyalandı.");
    } catch {
      toast("Paylaşım desteklenmiyor.");
    }
  };

  $("detailWatchBtn").onclick = () => {
    toggleWatch(id);
    openDetail(id);
  };

  $("detailSheet").showModal();
}

function openCodeInfo(code) {
  const entry = state.codesDict[code];
  $("codeTitle").textContent = `Nitelik Kodu: ${code}`;
  $("codeDescription").innerHTML = entry
    ? `<p><strong>${escapeHtml(entry.title)}</strong></p><p class="muted">${escapeHtml(entry.detail)}</p>`
    : `<p class="muted">Bu kod (${escapeHtml(code)}) için sözlük kaydı bulunamadı. Güncel ÖSYM nitelik kod kılavuzunu kontrol ediniz.</p>`;
  $("codeSheet").showModal();
}

function toggleWatch(id) {
  if (state.tracking[id]) {
    delete state.tracking[id];
    toast("İlan takipten çıkarıldı.");
  } else {
    state.tracking[id] = "İncelenecek";
    toast("İlan Takibim panosuna eklendi.");
  }
  writeStorage(STORAGE_KEYS.tracking, state.tracking);
  renderAll();
}

function hideListing(id) {
  if (!state.hidden.includes(id)) {
    state.hidden.push(id);
    writeStorage(STORAGE_KEYS.hidden, state.hidden);
    toast("İlan gizlendi. Profil sekmesinden geri alabilirsin.");
    renderAll();
  }
}

function switchView(view) {
  state.view = view;
  $("listingView").hidden = view !== "listings";
  $("quickSearchSection").hidden = view !== "listings";
  $("trackingView").hidden = view !== "tracking";
  $("profileView").hidden = view !== "profile";
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === view);
  });
  window.scrollTo({ top: 0, behavior: "instant" });
}

async function enableNotifications() {
  if (!("Notification" in window)) {
    toast("Bu tarayıcı bildirimleri desteklemiyor.");
    return;
  }
  const permission = await Notification.requestPermission();
  if (permission !== "granted") {
    toast("Bildirim izni verilmedi.");
    return;
  }
  const payload = {
    body: "Kadro Pusula bildirimleri aktif. Yeni ve acil ilanlar izlenecek.",
    icon: "./icon-180.png"
  };
  try {
    if ("serviceWorker" in navigator) {
      const reg = await Promise.race([
        navigator.serviceWorker.ready,
        new Promise((_, reject) => setTimeout(() => reject(new Error("SW timeout")), 1500))
      ]);
      if (reg && reg.showNotification) {
        await reg.showNotification("Kadro Pusula", payload);
        toast("Bildirimler etkinleştirildi.");
        return;
      }
    }
  } catch (err) {
    console.warn("SW notification fallback:", err);
  }
  try {
    new Notification("Kadro Pusula", payload);
    toast("Bildirimler etkinleştirildi.");
  } catch (err) {
    console.error("Notification error:", err);
    toast("Bildirim izni alındı.");
  }
}

function renderMeta() {
  const badge = $("sourceBadge");
  if (state.meta.is_sample) {
    badge.textContent = "ÖRNEK VERİ";
    badge.classList.remove("live");
  } else {
    badge.textContent = "CANLI VERİ";
    badge.classList.add("live");
  }
  badge.title = state.meta.source_note || "";
  $("lastUpdated").textContent = state.meta.updated_at
    ? `Son güncelleme: ${formatDate(state.meta.updated_at)}`
    : "Güncelleme bilgisi yok";
}

function renderAll() {
  renderProfileSummary();
  renderMeta();
  renderListings();
  renderTracking();
  renderHiddenList();
  renderNotifications();
}

async function loadData() {
  try {
    const [listingsRes, codesRes] = await Promise.all([
      fetch("./ilanlar.json", { cache: "no-store" }),
      fetch("./nitelik-kodlari.json", { cache: "no-store" })
    ]);
    if (!listingsRes.ok) throw new Error(`ilanlar.json HTTP ${listingsRes.status}`);
    const data = await listingsRes.json();
    state.meta = {
      updated_at: data.updated_at || null,
      is_sample: Boolean(data.is_sample),
      source_note: data.source_note || ""
    };
    state.listings = Array.isArray(data.listings) ? data.listings : (Array.isArray(data) ? data : []);
    state.codesDict = codesRes.ok ? await codesRes.json() : FALLBACK_CODES;
  } catch (err) {
    console.error("Veri yükleme hatası, yedek veriye geçiliyor:", err);
    state.meta = {
      updated_at: FALLBACK_DATA.updated_at,
      is_sample: Boolean(FALLBACK_DATA.is_sample),
      source_note: FALLBACK_DATA.source_note || "Yerleşik canlı önbellek kullanılıyor."
    };
    state.listings = FALLBACK_DATA.listings;
    state.codesDict = FALLBACK_CODES;
    if (window.location.protocol === "file:") {
      toast("Yerel dosya modunda yedek ilanlar açıldı.");
    } else {
      toast("Canlı JSON alınamadı, yerleşik veri gösteriliyor.");
    }
  }
  renderCityOptions();
  populateProfileForm();
  renderAll();
  maybeShowWelcome();
}

function maybeShowWelcome() {
  if (localStorage.getItem(STORAGE_KEYS.onboarded)) return;
  state.welcomeStep = 0;
  $("welcomeScore").value = state.profile.score || 81;
  $("welcomeCodes").value = (state.profile.codes || ["2001"]).join(", ");
  updateWelcomeStep();
  $("welcomeSheet").showModal();
}

function updateWelcomeStep() {
  document.querySelectorAll(".welcome-step").forEach((sec) => {
    sec.hidden = Number(sec.dataset.welcomeStep) !== state.welcomeStep;
  });
  document.querySelectorAll(".welcome-dot").forEach((dot, idx) => {
    dot.classList.toggle("active", idx <= state.welcomeStep);
  });
  $("welcomeBack").hidden = state.welcomeStep === 0;
  $("welcomeContinue").textContent = state.welcomeStep === 2 ? "Başla" : "Devam et";
}

function finishWelcome(skipped = false) {
  if (!skipped) {
    const score = Number($("welcomeScore").value);
    const codes = parseCodes($("welcomeCodes").value);
    const cities = [...document.querySelectorAll('input[name="welcomeCity"]:checked')].map((i) => i.value);
    state.profile.score = !Number.isNaN(score) && score >= 0 && score <= 100 ? score : 81;
    state.profile.codes = codes.length ? codes : ["2001"];
    state.profile.cities = cities;
    writeStorage(STORAGE_KEYS.profile, state.profile);
    populateProfileForm();
    renderCityOptions();
  }
  localStorage.setItem(STORAGE_KEYS.onboarded, "1");
  $("welcomeSheet").close();
  renderAll();
}

function setupEvents() {
  $("themeButton").addEventListener("click", () => {
    applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  });

  $("notificationButton").addEventListener("click", () => {
    renderNotifications();
    $("notificationSheet").showModal();
  });

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  $("searchInput").addEventListener("input", (e) => {
    state.search = e.target.value;
    renderListings();
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      switchView("listings");
      $("searchInput").focus();
    }
  });

  $("sortSelect").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderListings();
  });

  $("quickChips").addEventListener("click", (e) => {
    const chip = e.target.closest(".quick-chip");
    if (!chip) return;
    const type = chip.dataset.quick;
    const val = chip.dataset.value || "";
    if (type === "suitable") state.filters.quickSuitable = !state.filters.quickSuitable;
    if (type === "urgent") state.filters.quickUrgent = !state.filters.quickUrgent;
    if (type === "interviewless") state.filters.interviewless = !state.filters.interviewless;
    if (type === "new") state.filters.quickNew = !state.filters.quickNew;
    if (type === "channel") {
      const idx = state.filters.channels.indexOf(val);
      if (idx >= 0) state.filters.channels.splice(idx, 1);
      else state.filters.channels.push(val);
    }
    if (type === "city") {
      state.filters.quickCity = state.filters.quickCity === val ? "" : val;
    }
    writeStorage(STORAGE_KEYS.filters, state.filters);
    renderListings();
  });

  $("filterButton").addEventListener("click", () => {
    if ($("filterCitySearch")) $("filterCitySearch").value = "";
    syncFilterCityOptions();
    document.querySelectorAll('input[name="filterRecruitment"]').forEach((cb) => {
      cb.checked = state.filters.recruitments.includes(cb.value);
    });
    $("filterInterviewless").checked = Boolean(state.filters.interviewless);
    document.querySelectorAll('input[name="filterChannel"]').forEach((cb) => {
      cb.checked = state.filters.channels.includes(cb.value);
    });
    $("filterInstitutionType").value = state.filters.institutionType || "";
    $("filterDeadline").value = state.filters.deadline || "";
    $("filtersSheet").showModal();
  });

  $("filterAllTurkey").addEventListener("change", (e) => {
    state.filters.allTurkey = e.target.checked;
    if (state.filters.allTurkey) state.filters.cities = [];
    syncFilterCityOptions();
  });

  $("filtersForm").addEventListener("submit", (e) => {
    e.preventDefault();
    state.filters.allTurkey = $("filterAllTurkey").checked;
    state.filters.cities = state.filters.allTurkey
      ? []
      : [...document.querySelectorAll('input[name="filterCity"]:checked')].map((i) => i.value);
    if (!state.filters.allTurkey && state.filters.cities.length === 0) {
      state.filters.allTurkey = true;
    }
    state.filters.recruitments = [...document.querySelectorAll('input[name="filterRecruitment"]:checked')].map((i) => i.value);
    state.filters.interviewless = $("filterInterviewless").checked;
    state.filters.channels = [...document.querySelectorAll('input[name="filterChannel"]:checked')].map((i) => i.value);
    state.filters.institutionType = $("filterInstitutionType").value;
    state.filters.deadline = $("filterDeadline").value;
    writeStorage(STORAGE_KEYS.filters, state.filters);
    $("filtersSheet").close();
    renderListings();
  });

  $("resetFilters").addEventListener("click", () => {
    state.filters = structuredClone(DEFAULT_FILTERS);
    writeStorage(STORAGE_KEYS.filters, state.filters);
    syncFilterCityOptions();
    $("filtersForm").reset();
    $("filterAllTurkey").checked = true;
    renderListings();
  });

  $("activeFilters").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-clear-filter]");
    if (!btn) return;
    const key = btn.dataset.clearFilter;
    if (key === "cities") { state.filters.cities = []; state.filters.allTurkey = true; }
    if (key === "recruitments") state.filters.recruitments = [];
    if (key === "interviewless") state.filters.interviewless = false;
    if (key === "channels") state.filters.channels = [];
    if (key === "institutionType") state.filters.institutionType = "";
    if (key === "deadline") state.filters.deadline = "";
    writeStorage(STORAGE_KEYS.filters, state.filters);
    renderListings();
  });

  document.body.addEventListener("click", (e) => {
    const closeBtn = e.target.closest("[data-close]");
    if (closeBtn) {
      const dlg = $(closeBtn.dataset.close);
      if (dlg) dlg.close();
      return;
    }
    const actionEl = e.target.closest("[data-action]");
    if (actionEl) {
      const action = actionEl.dataset.action;
      if (action === "detail") {
        if ($("notificationSheet").open) $("notificationSheet").close();
        openDetail(actionEl.dataset.id);
      } else if (action === "watch") {
        toggleWatch(actionEl.dataset.id);
      } else if (action === "hide") {
        hideListing(actionEl.dataset.id);
      } else if (action === "code") {
        openCodeInfo(actionEl.dataset.code);
      }
      return;
    }
    const unhideBtn = e.target.closest("[data-unhide]");
    if (unhideBtn) {
      state.hidden = state.hidden.filter((id) => id !== unhideBtn.dataset.unhide);
      writeStorage(STORAGE_KEYS.hidden, state.hidden);
      renderAll();
      toast("İlan tekrar listeye alındı.");
    }
  });

  document.body.addEventListener("change", (e) => {
    if (e.target.matches('[data-action="status"]')) {
      const id = e.target.dataset.id;
      state.tracking[id] = e.target.value;
      writeStorage(STORAGE_KEYS.tracking, state.tracking);
      renderTracking();
      toast("Başvuru durumu güncellendi.");
    }
    if (e.target.matches("[data-doc-id]")) {
      const id = e.target.dataset.docId;
      const idx = e.target.dataset.docIdx;
      state.checklists[id] = state.checklists[id] || {};
      state.checklists[id][idx] = e.target.checked;
      writeStorage(STORAGE_KEYS.checklists, state.checklists);
      renderTracking();
    }
  });

  document.body.addEventListener("input", (e) => {
    if (e.target.matches("[data-note-id]")) {
      const id = e.target.dataset.noteId;
      state.notes[id] = e.target.value;
      writeStorage(STORAGE_KEYS.notes, state.notes);
    }
  });

  $("boardFilters").addEventListener("click", (e) => {
    const btn = e.target.closest(".board-filter");
    if (!btn) return;
    state.boardStatus = btn.dataset.boardStatus;
    document.querySelectorAll(".board-filter").forEach((b) => b.classList.toggle("active", b === btn));
    renderTracking();
  });

  $("profileForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const score = Number($("profileScore").value);
    const codes = parseCodes($("profileCodes").value);
    state.profile = {
      score: Number.isNaN(score) ? 81 : score,
      codes: codes.length ? codes : ["2001"],
      cities: [...document.querySelectorAll('input[name="profileCity"]:checked')].map((i) => i.value),
      age: $("profileAge").value.trim(),
      license: $("profileLicense").value,
      gender: $("profileGender").value,
      certificates: [...document.querySelectorAll('input[name="profileCertificate"]:checked')].map((i) => i.value)
    };
    writeStorage(STORAGE_KEYS.profile, state.profile);
    renderAll();
    toast("Profilin ve uygunluk hesapların güncellendi.");
  });

  ["prefSuitable", "prefCities", "prefUrgent"].forEach((id) => {
    $(id).addEventListener("change", () => {
      state.prefs = {
        suitable: $("prefSuitable").checked,
        cities: $("prefCities").checked,
        urgent: $("prefUrgent").checked
      };
      writeStorage(STORAGE_KEYS.prefs, state.prefs);
      renderNotifications();
    });
  });

  $("requestNotifications").addEventListener("click", enableNotifications);
  $("openInstallGuide").addEventListener("click", () => $("installGuideSheet").showModal());

  $("exportBackup").addEventListener("click", () => {
    const payload = {
      exported_at: new Date().toISOString(),
      profile: state.profile,
      tracking: state.tracking,
      hidden: state.hidden,
      notes: state.notes,
      checklists: state.checklists,
      prefs: state.prefs
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "kadro-pusula-yedek.json";
    a.click();
    URL.revokeObjectURL(url);
    toast("JSON yedeği indirildi.");
  });

  $("importBackup").addEventListener("click", () => $("backupFile").click());
  $("backupFile").addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      if (parsed.profile) { state.profile = { ...DEFAULT_PROFILE, ...parsed.profile }; writeStorage(STORAGE_KEYS.profile, state.profile); }
      if (parsed.tracking) { state.tracking = parsed.tracking; writeStorage(STORAGE_KEYS.tracking, state.tracking); }
      if (Array.isArray(parsed.hidden)) { state.hidden = parsed.hidden; writeStorage(STORAGE_KEYS.hidden, state.hidden); }
      if (parsed.notes) { state.notes = parsed.notes; writeStorage(STORAGE_KEYS.notes, state.notes); }
      if (parsed.checklists) { state.checklists = parsed.checklists; writeStorage(STORAGE_KEYS.checklists, state.checklists); }
      if (parsed.prefs) { state.prefs = parsed.prefs; writeStorage(STORAGE_KEYS.prefs, state.prefs); }
      populateProfileForm();
      renderCityOptions();
      renderAll();
      toast("Yedek başarıyla geri yüklendi.");
    } catch {
      toast("Geçersiz yedek dosyası.");
    }
    e.target.value = "";
  });

  $("welcomeContinue").addEventListener("click", () => {
    if (state.welcomeStep < 2) {
      state.welcomeStep += 1;
      updateWelcomeStep();
    } else {
      finishWelcome(false);
    }
  });
  $("welcomeBack").addEventListener("click", () => {
    if (state.welcomeStep > 0) {
      state.welcomeStep -= 1;
      updateWelcomeStep();
    }
  });
  $("welcomeSkip").addEventListener("click", () => finishWelcome(true));
  $("closeWelcome").addEventListener("click", () => finishWelcome(true));

  // Backdrop click to close dialog
  document.querySelectorAll("dialog.sheet").forEach((dlg) => {
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) dlg.close();
    });
  });

  // Offline status
  const syncOnline = () => { $("offlineBanner").hidden = navigator.onLine; };
  window.addEventListener("online", syncOnline);
  window.addEventListener("offline", syncOnline);
  syncOnline();

  // PWA install prompt
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    state.deferredPrompt = e;
    $("installBanner").hidden = false;
  });

  $("installButton").addEventListener("click", async () => {
    if (state.deferredPrompt) {
      state.deferredPrompt.prompt();
      await state.deferredPrompt.userChoice;
      state.deferredPrompt = null;
      $("installBanner").hidden = true;
    } else {
      $("installGuideSheet").showModal();
    }
  });
  $("closeInstall").addEventListener("click", () => { $("installBanner").hidden = true; });

  const wireCitySearch = (inputId, containerId) => {
    const input = $(inputId);
    if (!input) return;
    input.addEventListener("input", () => {
      const q = input.value.trim().toLocaleLowerCase("tr");
      $(containerId).querySelectorAll("label.check-option").forEach((lbl) => {
        lbl.hidden = Boolean(q) && !lbl.textContent.toLocaleLowerCase("tr").includes(q);
      });
    });
  };
  wireCitySearch("profileCitySearch", "profileCityOptions");
  wireCitySearch("filterCitySearch", "filterCityOptions");
}

function isLocalDevelopmentHost(hostname) {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, "");
  return host === "localhost" || host.endsWith(".localhost") || host === "127.0.0.1" || host === "::1";
}

const isLocalDevelopment = isLocalDevelopmentHost(window.location.hostname);

async function disableLocalServiceWorker() {
  if (!isLocalDevelopment || !("serviceWorker" in navigator)) return false;
  const reloadKey = `kadroPusula_swReloaded:${window.location.pathname}`;

  try {
    const registrations = await navigator.serviceWorker.getRegistrations();
    await Promise.all(registrations.map((registration) => registration.unregister()));

    if (!navigator.serviceWorker.controller) {
      sessionStorage.removeItem(reloadKey);
      return false;
    }

    if (sessionStorage.getItem(reloadKey) === "1") {
      console.error("Service Worker still controls the local page after unregistering.");
      return false;
    }

    sessionStorage.setItem(reloadKey, "1");
    window.location.reload();
    return true;
  } catch (err) {
    console.error("Yerel geliştirmede Service Worker devre dışı bırakılamadı:", err);
    return false;
  }
}

async function startApplication() {
  if (await disableLocalServiceWorker()) return;
  await loadData();
}

// Render local profile state before touching the network.
const savedTheme = readStorage(STORAGE_KEYS.theme, null);
applyTheme(savedTheme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
renderProfileSummary();
populateProfileForm();
setupEvents();
startApplication();

if ("serviceWorker" in navigator && window.location.protocol !== "file:" && !isLocalDevelopment) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((err) => console.warn("SW kayıt hatası:", err));
  });
}
