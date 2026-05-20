import firebase_admin
from firebase_admin import credentials, firestore

try:
    cred = credentials.Certificate("./serviceAccountKey.json")
    firebase_admin.initialize_app(cred, name="cleaner")
    db = firestore.client(app=firebase_admin.get_app("cleaner"))
    print("🧹 SİBER SÜPÜRGE AKTİF! ESKİ VERİLER İMHA EDİLİYOR...")
except Exception as e:
    print(f"❌ Bağlantı Hatası: {e}")
    exit()

def delete_collection(coll_ref, batch_size):
    docs = coll_ref.limit(batch_size).stream()
    deleted = 0
    for doc in docs:
        print(f"  [-] Silindi: {doc.id}")
        doc.reference.delete()
        deleted += 1
    if deleted >= batch_size:
        return delete_collection(coll_ref, batch_size)

# Temizlenecek Koleksiyonlar
collections_to_wipe = ['universities', 'internships']

for coll_name in collections_to_wipe:
    print(f"\n🗑️ '{coll_name.upper()}' tablosu tamamen siliniyor...")
    delete_collection(db.collection(coll_name), 100)

print("\n✅ TEMİZLİK BİTTİ! Veritabanı artık sıfır kilometre. Yeni verileri basabilirsin.")