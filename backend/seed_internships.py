import firebase_admin
from firebase_admin import credentials, firestore

try:
    cred = credentials.Certificate("./serviceAccountKey.json")
    firebase_admin.initialize_app(cred, name="internships_app")
    db = firestore.client(app=firebase_admin.get_app("internships_app"))
    print("🚀 Staj Veri Enjeksiyon Motoru Aktif!")
except Exception as e:
    print(f"❌ Bağlantı Hatası: {e}")
    exit()

def seed_internships():
    internships = [
        {
            "id": "dioki_infra",
            "companyName": "Dioki Petrokimya",
            "shortName": "DK",
            "role": "Altyapı ve Ağ Yönetimi Stajyeri",
            "department": "Bilgisayar/Ağ",
            "period": "Yaz 2026 (Temmuz-Ağustos)",
            "status": "AÇIK",
            "link": "https://www.dioki.com.tr/",
            "requirements": ["Linux Temelleri", "Cisco Paket İzleme Bilgisi", "Temel Ağ Topolojileri"]
        },
        {
            "id": "stellantis_sw",
            "companyName": "Stellantis Global",
            "shortName": "ST",
            "role": "Gömülü Sistemler & Yazılım Stajyeri",
            "department": "Yazılım/Elektronik",
            "period": "Yaz 2026 (Haziran-Eylül)",
            "status": "AÇIK",
            "link": "https://www.stellantis.com/en/careers",
            "requirements": ["C++ veya Python", "Git/GitHub", "Gömülü Sistem Mimarileri"]
        },
        {
            "id": "aselsan_defense",
            "companyName": "ASELSAN",
            "shortName": "AS",
            "role": "Savunma Sistemleri AR-GE Stajyeri",
            "department": "Bilgisayar/Elektrik",
            "period": "Yaz 2026 (Dönem 1 & 2)",
            "status": "KAPANDI",
            "link": "https://www.aselsan.com/tr/kariyer/staj-olanaklari",
            "requirements": ["3. veya 4. Sınıf Olmak", "Yüksek GPA (>3.00)", "Matlab veya C++ Bilgisi"]
        },
        {
            "id": "trendyol_tech",
            "companyName": "Trendyol Tech",
            "shortName": "TY",
            "role": "Backend / Go Developer Intern",
            "department": "Yazılım",
            "period": "Güz 2026 (Uzaktan/Hibrit)",
            "status": "AÇIK",
            "link": "https://trendyol.careers/",
            "requirements": ["Go veya Java Temelleri", "REST API Mimarisi", "SQL / NoSQL Veritabanı Bilgisi"]
        },
        {
            "id": "siemens_ind",
            "companyName": "Siemens Sanayi",
            "shortName": "SIE",
            "role": "Endüstri 4.0 ve Otomasyon Stajyeri",
            "department": "Endüstri/Elektrik",
            "period": "Yaz 2026 (Temmuz)",
            "status": "AÇIK",
            "link": "https://www.siemens.com/tr/tr/sirket/kariyer.html",
            "requirements": ["PLC Programlama Temelleri", "Yalın Üretim Teorisi", "İleri Düzey İngilizce"]
        }
    ]

    print("🛰️ Eski ilanlar taranıyor ve yeni siber veri paketleri basılıyor...")
    for positions in internships:
        db.collection("internships").document(positions["id"]).set(positions)
        print(f"✅ Canlı İlan Veritabanına Eklendi: {positions['companyName']} - {positions['role']}")

if __name__ == "__main__":
    seed_internships()