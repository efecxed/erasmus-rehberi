import firebase_admin
from firebase_admin import credentials, firestore

try:
    cred = credentials.Certificate("./serviceAccountKey.json")
    firebase_admin.initialize_app(cred)
    db = firestore.client()
    print("🚀 ECTS Veri Yükleme Motoru Bağlantısı Başarılı!")
except Exception as e:
    print(f"❌ Bağlantı Hatası: {e}")
    exit()

def seed_courses():
    # Canlı sorgulanabilecek örnek ders eşleşme matrisi
    courses = [
        {
            "localSchool": "Osmaniye Korkut Ata Üniversitesi",
            "localCourse": "Veri Yapıları ve Algoritmalar",
            "targetSchool": "Politecnico di Torino",
            "targetCourse": "Data Structures and Algorithms",
            "localEcts": 6,
            "targetEcts": 8,
            "status": "APPROVED",
            "count": 14
        },
        {
            "localSchool": "Osmaniye Korkut Ata Üniversitesi",
            "localCourse": "Gömülü Sistemler",
            "targetSchool": "Politecnico di Torino",
            "targetCourse": "Embedded Systems Architecture",
            "localEcts": 5,
            "targetEcts": 6,
            "status": "APPROVED",
            "count": 8
        },
        {
            "localSchool": "Osmaniye Korkut Ata Üniversitesi",
            "localCourse": "Yazılım Mühendisliği",
            "targetSchool": "Sapienza University of Rome",
            "targetCourse": "Object-Oriented Software Design",
            "localEcts": 6,
            "targetEcts": 6,
            "status": "APPROVED",
            "count": 19
        }
    ]

    print("🛰️ Canlı ders haritalama verileri Firestore'a aktarılıyor...")
    for c in courses:
        # Sorgulamayı kolaylaştırmak için döküman kimliğini benzersiz yapıyoruz
        doc_id = f"{c['localCourse']}_{c['targetSchool']}".replace(" ", "_")
        db.collection("course_mappings").document(doc_id).set(c)
        print(f"✅ Canlı Veri Hazır: {c['localCourse']} -> {c['targetSchool']}")

if __name__ == "__main__":
    seed_courses()