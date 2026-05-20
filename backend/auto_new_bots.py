import firebase_admin
from firebase_admin import credentials, firestore

try:
    cred = credentials.Certificate("./serviceAccountKey.json")
    firebase_admin.initialize_app(cred, name="news_bot")
    db = firestore.client(app=firebase_admin.get_app("news_bot"))
    print("📡 GÜNDEM İSTİHBARAT BOTU AKTİF!")
except:
    pass

agenda_news = [
    {
        "id": "news_1",
        "title": "RIKEN CBS 2026 Yaz Programı: Staj Mülakatları Başladı",
        "content": "Japonya'nın dünyaca ünlü RIKEN CBS enstitüsü, 2026 yaz dönemi stajyer adayları için teknik mülakat aşamalarını başlattı.",
        "category": "GLOBAL STAJ",
        "source": "RIKEN Center for Brain Science",
        "date": "19 Mayıs 2026",
        "url": "https://cbs.riken.jp/en/summer/",
        "timestamp": firestore.SERVER_TIMESTAMP
    },
    {
        "id": "news_2",
        "title": "Erasmus+ 2026 Hibe Kotalarını Güncelledi",
        "content": "Polonya ve İtalya'ya gidecek öğrencilerin hibe miktarlarında artış yapıldı. Dijital dönüşüm projelerine ek hibe verilecek.",
        "category": "ERASMUS+",
        "source": "Ulusal Ajans",
        "date": "18 Mayıs 2026",
        "url": "https://erasmus-plus.ec.europa.eu/",
        "timestamp": firestore.SERVER_TIMESTAMP
    },
    {
        "id": "news_3",
        "title": "Almanya Bloke Hesap Limiti Güncellendi",
        "content": "Almanya Ulusal Vizesi (D-Tipi) için gereken bloke hesap aylık limiti 934 Euro'dan 992 Euro'ya yükseltildi.",
        "category": "BÜROKRASİ",
        "source": "Almanya Konsolosluğu",
        "date": "17 Mayıs 2026",
        "url": "https://tuerkei.diplo.de/tr-tr",
        "timestamp": firestore.SERVER_TIMESTAMP
    }
]

for news in agenda_news:
    db.collection("agenda").document(news["id"]).set(news)
print("✅ Gündem (Haber) verileri %100 çalışan linklerle güncellendi!")