import firebase_admin
from firebase_admin import credentials, firestore

cred = credentials.Certificate("./serviceAccountKey.json")
firebase_admin.initialize_app(cred, name="news_app")
db = firestore.client(app=firebase_admin.get_app("news_app"))

agenda_news = [
    {
        "id": "news_tubitak", "title": "TÜBİTAK 2209-A Lisans Araştırma Projeleri Çağrısı",
        "content": "Üniversite öğrencilerinin hazırlayacağı araştırma projeleri için 25.000 TL hibe desteği başvuruları başladı. Özellikle Oyun Geliştirme, Yapay Zeka ve Ağ Güvenliği projeleri öncelikli değerlendiriliyor.",
        "category": "PROJE & HİBE", "source": "TÜBİTAK BİDEB", "date": "Güncel", "url": "https://www.tubitak.gov.tr/"
    },
    {
        "id": "news_unides", "title": "ÜNİ-DES: Üniversite - Sanayi İşbirliği Platformu Açıldı",
        "content": "Sanayi ve Teknoloji Bakanlığı, lisans bitirme tezlerini şirketlerle ortak yapmak isteyen öğrenciler için ÜNİ-DES portalını aktif etti. Petrokimya ve Savunma Sanayi şirketleri devrede.",
        "category": "KARİYER", "source": "Sanayi Bakanlığı", "date": "Güncel", "url": "https://sanayigorusmeleri.sanayi.gov.tr/"
    },
    {
        "id": "news_italy_grant", "title": "İtalya EDISU Burs Miktarları Güncellendi",
        "content": "PoliTo gibi üniversitelere gidecek öğrenciler için İtalyan hükümeti gelir beyanı (ISEE) limitlerini esnetti. Yıllık burs miktarı ortalama 7.200 Euro'ya yükseltildi.",
        "category": "ERASMUS+", "source": "EDISU Piemonte", "date": "Güncel", "url": "https://www.edisu.piemonte.it/"
    }
]

for news in agenda_news: db.collection("agenda").document(news["id"]).set(news)
print("✅ Güncel TÜBİTAK ve Proje Haberleri Gündem'e Eklendi.")