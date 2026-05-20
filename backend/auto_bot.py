import firebase_admin
from firebase_admin import credentials, firestore
import requests
import time

# 1. FIREBASE BAĞLANTISI
try:
    cred = credentials.Certificate("./serviceAccountKey.json")
    firebase_admin.initialize_app(cred, name="auto_bot")
    db = firestore.client(app=firebase_admin.get_app("auto_bot"))
    print("🤖 SİBER İSTİHBARAT BOTU AKTİF EDİLDİ!")
except Exception as e:
    print(f"❌ Firebase Bağlantı Hatası: {e}")
    exit()

def fetch_and_inject_jobs():
    print("🌍 Küresel ağlar taranıyor... Gerçek yazılım ilanları aranıyor...")
    
    # Gerçek zamanlı ücretsiz bir iş/staj API'si kullanıyoruz (Remotive API)
    url = "https://remotive.com/api/remote-jobs?category=software-dev&limit=6"
    
    try:
        response = requests.get(url)
        data = response.json()
        jobs = data.get("jobs", [])
        
        if not jobs:
            print("⚠️ Yeni ilan bulunamadı.")
            return

        print(f"✅ Ağda {len(jobs)} adet yeni pozisyon tespit edildi. Veritabanına işleniyor...")
        
        for job in jobs:
            # API'den gelen karmaşık veriyi BİZİM veritabanımızın formatına (şablonumuza) uyduruyoruz
            company_name = job.get("company_name", "Bilinmeyen Şirket")
            
            job_data = {
                "id": f"auto_{job.get('id')}",
                "companyName": company_name,
                "shortName": company_name[:2].upper(),
                "country": "GLOBAL", # Remote/Global ilanlar olduğu için
                "role": job.get("title", "Yazılım Geliştirici"),
                "department": "Yazılım / Bilgisayar",
                "period": "Anında Başlangıç (AÇIK)",
                "status": "AÇIK",
                "link": job.get("url", "https://remotive.com")
            }
            
            # Veriyi Firebase'e Bas!
            db.collection("internships").document(job_data["id"]).set(job_data)
            print(f" injected -> {job_data['companyName']} - {job_data['role']}")
            
            # API'ye çok yüklenmemek için araya milisaniyelik bekleme koyuyoruz
            time.sleep(0.2)
            
        print("🚀 GÖREV TAMAMLANDI: Yeni staj/iş ilanları başarıyla sisteme aktarıldı!")

    except Exception as e:
        print(f"❌ Veri çekme sırasında bir hata oluştu: {e}")

if __name__ == "__main__":
    fetch_and_inject_jobs()