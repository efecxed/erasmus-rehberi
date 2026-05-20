import firebase_admin
from firebase_admin import credentials, firestore

try:
    cred = credentials.Certificate("./serviceAccountKey.json")
    firebase_admin.initialize_app(cred)
    db = firestore.client()
    print("🚀 Veri Enjeksiyon Motoru Bağlantısı Başarılı!")
except Exception as e:
    print(f"❌ Bağlantı Hatası: {e}")
    exit()

def seed_database():
    universities = [
        {
            "id": "polito",
            "shortName": "POLITO",
            "fullName": "Politecnico di Torino",
            "country": "İTALYA 🇮🇹",
            "desc": "Avrupa'nın en prestijli mühendislik okullarından biri. Özellikle yazılım, otomotiv ve sistem mühendisliğinde dünya markası.",
            "vlogUrl": "https://www.youtube.com/results?search_query=politecnico+di+torino+erasmus+vlog+türk",
            "shortsUrl": "https://www.instagram.com/explore/tags/politotorino/",
            "checklist": [
                "EDISU burs başvurularını asla kaçırmayın (Temmuz başı son gün).",
                "Torino içi ulaşım kartı (GTT) öğrenci için yıllık 150€ civarıdır.",
                "Sözlü sınavlara (Orale) hazır olun, profesörler projelerinizi satır satır kod incelemesi yaparak sorgular."
            ]
        },
        {
            "id": "sapienza",
            "shortName": "SAPIENZA",
            "fullName": "Sapienza University of Rome",
            "country": "İTALYA 🇮🇹",
            "desc": "Roma'nın kalbinde yer alan, Avrupa'nın en köklü ve en büyük üniversitelerinden biri. Yapay zeka ve veri bilimi laboratuvarları çok gelişmiştir.",
            "vlogUrl": "https://www.youtube.com/results?search_query=sapienza+university+of+rome+erasmus+vlog",
            "shortsUrl": "https://www.instagram.com/explore/tags/sapienzaroma/",
            "checklist": [
                "Roma'da ev bulmak tam bir kaos, kabul alır almaz hemen yurt ve oda aramaya başlayın.",
                "Laziodisco burs protokollerini yakından takip edin.",
                "Kampüs içindeki efsanevi kütüphanelerde yer bulmak için sabah erken kalkmalısınız."
            ]
        },
        {
            "id": "wut",
            "shortName": "WUT",
            "fullName": "Warsaw University of Technology",
            "country": "POLONYA 🇵🇱",
            "desc": "Düşük yaşam maliyeti ve inanılmaz yüksek teknik eğitim kalitesiyle Türk bilgisayar mühendislerinin bir numaralı Erasmus tercihidir.",
            "vlogUrl": "https://www.youtube.com/results?search_query=warsaw+university+of+technology+erasmus+vlog",
            "shortsUrl": "https://www.instagram.com/explore/tags/warsawpolytechnic/",
            "checklist": [
                "VFS Global Polonya vize randevusunu gitmeden en az 4 ay önce kovalamaya başlayın.",
                "Zloty (PLN) para birimi nedeniyle Euro harcarken en karlı ve bütçe dostu olduğunuz ülkedir.",
                "Galeria Centralna öğrenci kantininde yemekler yarı fiyatınadır."
            ]
        },
        {
            "id": "vgtu",
            "shortName": "VILNIUS TECH",
            "fullName": "Vilnius Gediminas Technical University",
            "country": "LİTVANYA 🇱🇹",
            "desc": "Yüksek teknoloji odaklı eğitim mimarisi ve Baltık ülkelerinin en hareketli, en dinamik öğrenci ekosistemine sahip okuldur.",
            "vlogUrl": "https://www.youtube.com/results?search_query=vilnius+tech+erasmus+vlog",
            "shortsUrl": "https://www.instagram.com/explore/tags/vilniustech/",
            "checklist": [
                "MIGRIS oturma izni başvurusunu Türkiye'den çıkmadan online olarak eksiksiz tamamlayın.",
                "Saulėtekis kampüsü yurtları tamamen uluslararası öğrencilerle doludur, sosyalleşmek çok kolaydır.",
                "Boltt ve ISIC kart indirimleri sayesinde ulaşım neredeyse bedavaya gelir."
            ]
        },
        {
            "id": "tuberlin",
            "shortName": "TU BERLIN",
            "fullName": "Technical University of Berlin",
            "country": "ALMANYA 🇩🇪",
            "desc": "Avrupa’nın teknoloji ve start-up kalbinde, devasa bir Türk mühendislik topluluğuyla iç içe, endüstriyle tam entegre eğitim.",
            "vlogUrl": "https://www.youtube.com/results?search_query=tu+berlin+erasmus+vlog",
            "shortsUrl": "https://www.instagram.com/explore/tags/tuberlin/",
            "checklist": [
                "Berlin'de oda (WG) bulmak vize almaktan daha zordur, şimdiden WG-Gesucht uygulamasını indirin.",
                "Dönemlik harç yatırıldıktan sonra verilen Semesterticket ile tüm eyalette toplu taşıma ücretsizdir.",
                "Mühendislik kütüphanesi siber bir tapınak gibidir, 7/24 çalışabilirsiniz."
            ]
        }
    ]

    print("🛰️ Veritabanı temizleniyor ve güncel paketler enjekte ediliyor...")
    for uni in universities:
        db.collection("universities").document(uni["id"]).set(uni)
        print(f"✅ Canlı Veritabanına Yüklendi: {uni['fullName']}")

if __name__ == "__main__":
    seed_database()