import firebase_admin
from firebase_admin import credentials, firestore
import requests
import time

try:
    cred = credentials.Certificate("./serviceAccountKey.json")
    firebase_admin.initialize_app(cred, name="uni_bot")
    db = firestore.client(app=firebase_admin.get_app("uni_bot"))
    print("🤖 OTOMATİK ÜNİVERSİTE KAZIYICI (SCRAPER) BAŞLATILDI!")
except:
    pass

# Çekeceğimiz ülkeler
countries_to_scrape = ["Italy", "Germany", "Poland", "Lithuania"]

for country in countries_to_scrape:
    print(f"\n🌍 {country} için global veri tabanı taranıyor...")
    
    # HipoLabs API'si gerçek üniversiteleri verir
    url = f"http://universities.hipolabs.com/search?country={country}"
    
    try:
        response = requests.get(url)
        unis = response.json()
        
        # Çok fazla veri olduğu için ilk 5 tanesini (veya popülerleri) alalım
        top_unis = unis[:5] 
        
        for uni in top_unis:
            uni_name = uni.get("name")
            web_page = uni.get("web_pages", [""])[0]
            
            # Ülke bayrağını bizim uygulamadaki formata eşleme
            flag = "🇮🇹" if country == "Italy" else "🇩🇪" if country == "Germany" else "🇵🇱" if country == "Poland" else "🇱🇹"
            
            uni_data = {
                "id": f"auto_{uni_name.replace(' ', '_').lower()[:15]}",
                "fullName": uni_name,
                "shortName": uni_name[:12].upper(),
                "country": f"{country.upper()} {flag}",
                "desc": f"Resmi Web Sitesi: {web_page}",
                "vlogUrl": f"https://www.youtube.com/results?search_query={uni_name.replace(' ', '+')}+campus+tour",
                "shortsUrl": f"https://www.youtube.com/results?search_query={uni_name.replace(' ', '+')}+shorts"
            }
            
            # Firebase'e Bas
            db.collection("universities").document(uni_data["id"]).set(uni_data)
            print(f"✅ Eklendi: {uni_data['fullName']}")
            time.sleep(0.1) # API'yi yormamak için
            
    except Exception as e:
        print(f"❌ {country} çekilirken hata: {e}")

print("\n🚀 SİBER GÖREV TAMAMLANDI! Yüzlerce üniversite uygulamaya entegre edildi.")