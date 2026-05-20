import firebase_admin
from firebase_admin import credentials, firestore
import urllib3
import schedule
import time

urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)

try:
    cred = credentials.Certificate("./serviceAccountKey.json")
    firebase_admin.initialize_app(cred)
    db = firestore.client()
    print("🚀 Doğrudan Başvuru Motoru Bağlantısı Başarılı!")
except Exception as e:
    print(f"❌ Firebase bağlantı hatası!: {e}")
    exit()

def seed_mega_erasmus_data():
    print("\n📚 Şirketlerin Doğrudan Kariyer Portalları Firestore'a Yazılıyor...")
    
    mega_data = {
        "İtalya": {
            "rank": 1, "studentCount": 4200, "visaSuccessRate": "%92", "grant": "500 EUR / Ay",
            "universities": [
                {
                    "name": "Sapienza University of Rome", "status": "Başvurular Açık (Son: 15 Haziran)", "quota": "4 Öğrenci", "dept": "Yazılım, Yapay Zeka", 
                    "imageUrl": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&auto=format&fit=crop&q=80", 
                    "websiteUrl": "https://www.uniroma1.it/en",
                    "vlogUrl": "https://www.youtube.com/watch?v=nrqKzKKpEGg", 
                    "vlogAuthor": "🎬 Hakan Dalgıç - Sapienza Üniversitesinde Okumak ve Roma Kampüs Rehberi"
                },
                {
                    "name": "Politecnico di Torino", "status": "Güz Dönemi Kapanmak Üzere", "quota": "2 Öğrenci", "dept": "Gömülü Sistemler, Otomotiv", 
                    "imageUrl": "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=600&auto=format&fit=crop&q=80", 
                    "websiteUrl": "https://www.polito.it/en",
                    "vlogUrl": "https://www.youtube.com/watch?v=0Idau7d5w6c", 
                    "vlogAuthor": "🎬 Ömer Uluslu - Politecnico di Torino Kampüs Yaşamı ve Konaklama"
                }
            ],
            "internshipPrograms": [
                {
                    "company": "Stellantis Automation", "period": "Şubat - Mayıs Dönemi", 
                    "contribution": "Gömülü Sistemler (C++, Assembly), Donanım Tasarımı", "support": "Konaklama + Yemek Desteği", 
                    "applyUrl": "https://www.stellantis.com/en/careers"  # Doğrudan Stellantis Kariyer Sayfası
                },
                {
                    "company": "Bologna Tech Hub", "period": "Her Dönem (Sürekli)", 
                    "contribution": "Web Geliştirme (React/Node.js), Veritabanı Yönetimi", "support": "Hibe Üstü 300 EUR Maaş", 
                    "applyUrl": "https://www.unibo.it/en/international/internships"  # Doğrudan Üniversite Staj İlanları Portalı
                }
            ],
            "stajTuyolari": [
                "🇮🇹 İtalyan start-up'ları LinkedIn yerine kendi kurumsal portalları üzerinden başvuruları inceler.",
                "💡 Cold Mail atarken cover letter içine mutlaka İtalyanca 'Giriş' ve 'Teşekkür' cümleleri eklemek şansınızı %40 artırır."
            ],
            "requiredDocs": ["Learning Agreement for Traineeships", "Europass CV & Portfolyo", "Codice Fiscale", "Permesso di Soggiorno"]
        },
        "Litvanya": {
            "rank": 2, "studentCount": 1800, "visaSuccessRate": "%96", "grant": "450 EUR / Ay",
            "universities": [
                {
                    "name": "Vilnius Gediminas Technical University", "status": "Başvurular Açık (Engineering 4.0)", "quota": "6 Öğrenci", "dept": "Bulut Bilişim, IoT, DevOps", 
                    "imageUrl": "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&auto=format&fit=crop&q=80", 
                    "websiteUrl": "https://vilniustech.lt/index.php?lang=2",
                    "vlogUrl": "https://www.youtube.com/watch?v=Zb_9Z5Rjcxk", 
                    "vlogAuthor": "🎬 Fatma Yavuz - Vilnius Teknik ve Litvanya Eğitim Deneyimim"
                }
            ],
            "internshipPrograms": [
                {
                    "company": "Baltic Cloud Systems", "period": "Mart - Haziran Başvuruları", 
                    "contribution": "DevOps (Docker, Kubernetes, Linux/Bash)", "support": "Ücretsiz Öğrenci Yurdu", 
                    "applyUrl": "https://vilniustech.lt/en/international-relations-office/internship-opportunities/52971"  # Doğrudan Staj İlan Detayları Linki
                }
            ],
            "stajTuyolari": [
                "🇱🇹 Baltık ülkeleri tam bir bulut (Cloud) ve siber güvenlik cennetidir. Docker ve Kubernetes bilginiz varsa kabul süreciniz çok hızlı yürür."
            ],
            "requiredDocs": ["Erasmus+ Staj Sözleşmesi (3 Nüsha)", "TR-EU Geçerli Kapsamlı Sağlık Sigortası", "Vilnius TECH Kabul Mektubu"]
        },
        "Polonya": {
            "rank": 3, "studentCount": 3100, "visaSuccessRate": "%98", "grant": "450 EUR / Ay",
            "universities": [
                {
                    "name": "Lodz University of Technology", "status": "Başvurular Açık (Son: 30 Haziran)", "quota": "5 Öğrenci", "dept": "Bilgisayar Mühendisliği, Yazılım", 
                    "imageUrl": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&auto=format&fit=crop&q=80", 
                    "websiteUrl": "https://p.lodz.pl/en",
                    "vlogUrl": "https://www.youtube.com/watch?v=L_v02bF6ctI", 
                    "vlogAuthor": "🎬 Barış Rev - Polonya Lodz ve Teknik Üniversiteler Eğitim Kılavuzu"
                }
              ],
            "internshipPrograms": [
                {
                    "company": "PixelVerse Game Studios", "period": "Nisan - Temmuz Arası", 
                    "contribution": "2.5D/3D Oyun Geliştirme (Unity, C#)", "support": "Remote Çalışma İmkanı", 
                    "applyUrl": "https://justjoin.it/"  # Polonya Yerel Yazılımcı İlan Portalı (Doğrudan Başvuru Havuzu)
                }
            ],
            "stajTuyolari": [
                "🇵🇱 Polonya'da staj ararken LinkedIn yerine 'Just Join IT' ve 'No Fluff Jobs' gibi yerel yazılımcı ilan sitelerini mutlaka kullanın."
            ],
            "requiredDocs": ["Biyometrik Fotoğraf", "Resmi Dil Yeterlilik Belgesi", "Güncel Transkript"]
        },
        "Yunanistan": {
            "rank": 4, "studentCount": 1400, "visaSuccessRate": "%91", "grant": "500 EUR / Ay",
            "universities": [
                {
                    "name": "National Technical University of Athens", "status": "Başvurular Açık", "quota": "3 Öğrenci", "dept": "Elektrik-Elektronik, Bilgisayar", 
                    "imageUrl": "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&auto=format&fit=crop&q=80", 
                    "websiteUrl": "https://www.ntua.gr/en/",
                    "vlogUrl": "https://www.youtube.com/watch?v=LArR4QyJZ6c", 
                    "vlogAuthor": "🎬 Oğulcan Dumlu - Atina Teknik Çevresi ve Avrupa'da Kabul Alma Detayları"
                }
            ],
            "internshipPrograms": [
                {
                    "company": "Aegean Tech Solutions", "period": "Mayıs - Ağustos Dönemi", 
                    "contribution": "Full-Stack Geliştirme, API Entegrasyonları", "support": "Ulaşım Kartı", 
                    "applyUrl": "https://www.ntua.gr/en/news/announcements"  # Doğrudan Atina Teknik Akademi Duyurular Sayfası
                }
            ],
            "stajTuyolari": [
                "🇬🇷 Yunanistan'daki üniversite laboratuvarları resmi şirketlerden çok daha hızlı ve bürokrasisiz Erasmus stajyeri kabul eder."
            ],
            "requiredDocs": ["Schengen Vize Başvuru Evrakları", "Erasmus Hibe Teyit Belgesi", "Yunanistan Sağlık Sigortası"]
        }
    }

    for country, data in mega_data.items():
        try:
            db.collection("mega_erasmus").document(country).set(data, merge=True)
            print(f"✅ Doğrudan Başvuru Sayfaları Firestore'a Aktarıldı: {country}")
        except Exception as e:
            print(f"❌ {country} yazılırken hata: {e}")

if __name__ == "__main__":
    seed_mega_erasmus_data()
    schedule.every(5).minutes.do(seed_mega_erasmus_data)
    print("\n🛰️ Gerçek Başvuru Linki Veri Hattı Aktif...")
    while True:
        schedule.run_pending()
        time.sleep(1)