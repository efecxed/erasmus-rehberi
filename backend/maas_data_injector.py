import firebase_admin
from firebase_admin import credentials, firestore

try:
    cred = credentials.Certificate("./serviceAccountKey.json")
    firebase_admin.initialize_app(cred, name="mass_injector")
    db = firestore.client(app=firebase_admin.get_app("mass_injector"))
    print("⚡ MÜHENDİSLİK VERİ BANKASI BAĞLANTISI AKTİF! ENJEKSİYON BAŞLIYOR... ⚡")
except Exception as e:
    print(f"❌ Bağlantı Hatası: {e}")
    exit()

# 💼 1. DEVASE STAJ VERİ SETİ
internships_pool = [
    {
        "id": "dioki_infra_2026",
        "companyName": "Dioki Petrokimya",
        "shortName": "DK",
        "role": "Altyapı, Ağ Güvenliği ve Sistem Mühendisliği Stajyeri",
        "department": "Bilgisayar / Ağ",
        "period": "Yaz 2026 (Temmuz - Ağustos)",
        "status": "AÇIK",
        "link": "https://www.dioki.com.tr/",
        "requirements": ["Linux Sistem Yönetimi", "Cisco Paket İzleme ve Topoloji Bilgisi", "Temel Ağ Protokolleri (TCP/IP)"]
    },
    {
        "id": "baykar_yazilim_2026",
        "companyName": "BAYKAR Savunma",
        "shortName": "BY",
        "role": "Otonom Yazılım ve Yapay Zeka Staj Programı",
        "department": "Yazılım / Bilgisayar",
        "period": "Yaz 2026 (Dönem 1: Haziran-Temmuz)",
        "status": "AÇIK",
        "link": "https://kariyer.baykartech.com/",
        "requirements": ["C++ veya Python", "ROS (Robot Operating System) Temelleri", "Lineer Cebir ve Algoritma Bilgisi"]
    },
    {
        "id": "aselsan_embed_2026",
        "companyName": "ASELSAN",
        "shortName": "AS",
        "role": "Gömülü Sistemler ve Donanım Tasarım Stajyeri",
        "department": "Bilgisayar / Elektrik-Elektronik",
        "period": "Yaz 2026 (Dönem 2: Ağustos)",
        "status": "AÇIK",
        "link": "https://www.aselsan.com/tr/kariyer/staj-olanaklari",
        "requirements": ["Mikrodenetleyici Programlama (STM32/Arduino)", "C Dili Hakimiyeti", "Temel Devre Analizi Bilgisi"]
    },
    {
        "id": "trendyol_backend_2026",
        "companyName": "Trendyol Tech",
        "shortName": "TY",
        "role": "Backend Developer Intern (Go / Java)",
        "department": "Yazılım",
        "period": "Güz 2026 (Uzaktan / Hibrit)",
        "status": "AÇIK",
        "link": "https://trendyol.careers/",
        "requirements": ["REST API Mimarisi", "SQL ve NoSQL Veritabanı Mantığı", "OOP Kavramlarına Hakimiyet"]
    },
    {
        "id": "siemens_industry_2026",
        "companyName": "Siemens Türkiye",
        "shortName": "SIE",
        "role": "Endüstri 4.0, IoT ve Otomasyon Sistemleri Stajı",
        "department": "Endüstri / Elektrik",
        "period": "Yaz 2026 (Temmuz)",
        "status": "AÇIK",
        "link": "https://www.siemens.com/tr/tr/sirket/kariyer.html",
        "requirements": ["PLC Programlama Giriş", "Endüstriyel Haberleşme Protokolleri", "İleri Düzey İngilizce"]
    },
    {
        "id": "google_emea_2026",
        "companyName": "Google EMEA",
        "shortName": "GG",
        "role": "Software Engineering Intern (Münih/Zürih)",
        "department": "Yazılım / Bilgisayar",
        "period": "Yaz 2026 (3 Ay - Tam Zamanlı)",
        "status": "AÇIK",
        "link": "https://www.google.com/about/careers/applications/",
        "requirements": ["Veri Yapıları ve Algoritmalar (LeetCode Tarzı)", "Java, C++ veya Python", "Akıcı İngilizce"]
    },
    {
        "id": "amazon_aws_2026",
        "companyName": "Amazon Web Services (AWS)",
        "shortName": "AMZ",
        "role": "Cloud Support Associate Intern",
        "department": "Bilgisayar / Ağ",
        "period": "Güz 2026 (6 Ay Uzun Dönem)",
        "status": "AÇIK",
        "link": "https://amazon.jobs/",
        "requirements": ["Temel Bulut Bilişim Bilgisi (AWS/Azure)", "Networking Esasları", "İletişim Becerileri"]
    },
    {
        "id": "mercedes_tech_2026",
        "companyName": "Mercedes-Benz Tech",
        "shortName": "MB",
        "role": "Otomotiv Yazılımları ve Tanılama Stajyeri",
        "department": "Yazılım / Endüstri",
        "period": "Yaz 2026 (Haziran - Eylül)",
        "status": "KAPANDI",
        "link": "https://www.mercedes-benz.com.tr/passengercars/the-brand/careers.html",
        "requirements": ["Python ile Veri Analizi", "CAN-bus Protokol Bilgisi", "3. veya 4. Sınıf Mühendislik Öğrencisi"]
    },
    {
        "id": "havelsan_cyber_2026",
        "companyName": "HAVELSAN",
        "shortName": "HV",
        "role": "Siber Güvenlik ve Defansif Operasyonlar Stajyeri",
        "department": "Bilgisayar / Yazılım",
        "period": "Yaz 2026 (Temmuz)",
        "status": "AÇIK",
        "link": "https://www.havelsan.com.tr/kariyer/staj-programi",
        "requirements": ["Sızma Testi Temelleri", "Wireshark Kullanımı", "Kriptografi Esasları Bilgisi"]
    },
    {
        "id": "akbank_fintech_2026",
        "companyName": "Akbank Teknoloji",
        "shortName": "AK",
        "role": "Fintech & Dijital Bankacılık Yazılım Stajı",
        "department": "Yazılım",
        "period": "Yaz 2026 (Agile Ekiplerde)",
        "status": "AÇIK",
        "link": "https://www.akbank.com/tr-tr/kariyer/",
        "requirements": ["Spring Boot veya .NET Core Temelleri", "Git Versiyon Kontrolü", "Scrum Metodolojisi Teorisi"]
    }
]

# 🏛️ 2. DEVASE ÜNİVERSİTE REHBER VERİ SETİ
universities_pool = [
    {
        "id": "polito",
        "shortName": "POLITO",
        "fullName": "Politecnico di Torino",
        "country": "İTALYA 🇮🇹",
        "desc": "Avrupa'nın mühendislik kalesi. Yazılım mimarileri, veri merkezleri ve endüstriyel otomasyonda akredite lider okul.",
        "vlogUrl": "https://www.youtube.com/results?search_query=politecnico+di+torino+erasmus+vlog+türk",
        "shortsUrl": "https://www.instagram.com/explore/tags/politotorino/",
        "checklist": [
            "EDISU burs başvuruları en kritik adımdır. Gelir beyanı belgelerinizi (İtalyanca tercümeli ve apostilli) Temmuz başına kadar teslim etmelisiniz.",
            "Torino içi ulaşım için GTT web sitesinden yıllık öğrenci aboneliği çıkartın (Yaklaşık 150 Euro).",
            "Sınavlar genellikle 'Orale' yani sözlü mülakat şeklinde yapılır. Profesörler kod bloklarınızı canlı tahtada inceleyebilir."
        ]
    },
    {
        "id": "sapienza",
        "shortName": "SAPIENZA",
        "fullName": "Sapienza University of Rome",
        "country": "İTALYA 🇮🇹",
        "desc": "Roma'nın kalbinde devasa bir ekosistem. Yapay zeka, siber güvenlik ve büyük veri laboratuvarları İtalya'nın en gelişmişidir.",
        "vlogUrl": "https://www.youtube.com/results?search_query=sapienza+university+of+rome+erasmus+vlog",
        "shortsUrl": "https://www.instagram.com/explore/tags/sapienzaroma/",
        "checklist": [
            "Roma'da kiralık oda bulmak tam bir krizdir. Kabul mektubu geldiği saniye Facebook grupları, Uniplaces ve Spotahome üzerinden aramalara başlayın.",
            "Laziodisco burs protokollerini takip edin; yemekhane ve konaklama desteği sağlar.",
            "Kampüsteki ana kütüphanede (Biblioteca Alessandrina) yer bulmak için sabah 8:30'da sırada olmalısınız."
        ]
    },
    {
        "id": "wut",
        "shortName": "WUT",
        "fullName": "Warsaw University of Technology",
        "country": "POLONYA 🇵🇱",
        "desc": "Bütçe dostu yaşam maliyeti ve Doğu Avrupa'nın en iddialı bilgisayar mühendisliği ve veri bilimi müfredatına sahip teknik okulu.",
        "vlogUrl": "https://www.youtube.com/results?search_query=warsaw+university+of+technology+erasmus+vlog",
        "shortsUrl": "https://www.instagram.com/explore/tags/warsawpolytechnic/",
        "checklist": [
            "Polonya D-Tipi vizesi için VFS Global randevuları bahar aylarında kilitlenir. Randevuyu erkenden koparmalısınız.",
            "Para birimi Zloty (PLN) olduğu için Euro hibesini burada harcamak öğrencileri ekonomik olarak çok rahat ettirir.",
            "Okulun kendi yurtları (Akademik) son derece ucuzdur, özel ev kiralamaktan kaçının."
        ]
    },
    {
        "id": "vgtu",
        "shortName": "VILNIUS TECH",
        "fullName": "Vilnius Gediminas Technical University",
        "country": "LİTVANYA 🇱🇹",
        "desc": "Yüksek teknoloji laboratuvarları, bulut bilişim altyapıları ve Baltık bölgesinin en yoğun uluslararası öğrenci ağı.",
        "vlogUrl": "https://www.youtube.com/results?search_query=vilnius+tech+erasmus+vlog",
        "shortsUrl": "https://www.instagram.com/explore/tags/vilniustech/",
        "checklist": [
            "MIGRIS (Litvanya Göçmenlik Sistemi) üzerinden oturma izni ön başvurusunu online olarak gitmeden yapmalısınız.",
            "Saulėtekis kampüsündeki yurtlar (Dormitory 4 ve 5) Türk öğrencilerin merkezidir, sosyalleşme krizini sıfıra indirir.",
            "Kış dönemi gidecekseniz -20 ve -25 derecelere hazırlıklı olun, termal ekipman şarttır."
        ]
    },
    {
        "id": "tuberlin",
        "shortName": "TU BERLIN",
        "fullName": "Technical University of Berlin",
        "country": "ALMANYA 🇩🇪",
        "desc": "Avrupa'nın teknoloji ve start-up başkentinde, endüstri devleriyle doğrudan entegre çalışan siber bir mühendislik okulu.",
        "vlogUrl": "https://www.youtube.com/results?search_query=tu+berlin+erasmus+vlog",
        "shortsUrl": "https://www.instagram.com/explore/tags/tuberlin/",
        "checklist": [
            "Berlin'de ev veya oda (WG) bulmak vize almaktan zordur. WG-Gesucht uygulamasında her gün onlarca ilan kovalamalısınız.",
            "DÖNEMLİK BİLET (Semesterticket) size tüm Berlin ve çevresindeki toplu taşımayı tamamen ücretsiz kullanma hakkı verir.",
            "Tiergarten kampüsü kütüphanesi 7/24 açıktır ve mühendislik kaynakları açısından tam bir hazinedir."
        ]
    }
]

print("📦 Veri paketleri hazırlandı. Firestore entegrasyonu başlatılıyor...")

for job in internships_pool:
    db.collection("internships").document(job["id"]).set(job)
    print(f"🔹 [STAJ] Veritabanına Yazıldı: {job['companyName']} -> {job['role']}")

for uni in universities_pool:
    db.collection("universities").document(uni["id"]).set(uni)
    print(f"🔸 [ÜNİVERSİTE] Veritabanına Yazıldı: {uni['fullName']}")

print("🚀 SİBER ENJEKSİYON TAMAMLANDI!")