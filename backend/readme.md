# 📡 CyberNode: Merkezi Kariyer ve İstihbarat Ağı

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-1B1F23?style=for-the-badge&logo=expo&logoColor=white)
![Firebase](https://img.shields.io/badge/firebase-ffca28?style=for-the-badge&logo=firebase&logoColor=black)
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)

> *"Geleceğin mühendisleri için manuel veri girişini ortadan kaldıran, tamamen otomatik, siber güvenlik temalı global staj ve eğitim istihbarat platformu."*

## 🚀 Proje Vizyonu
Öğrencilerin Erasmus süreçlerinde, uluslararası staj başvurularında ve kariyer planlamalarında yaşadığı bilgi kirliliğini çözmek amacıyla geliştirilmiştir. Sistem, manuel veri girişi yerine **Python Web Scraper ve API botları** ile beslenen, gerçek zamanlı bir Firebase veritabanı üzerinde çalışır.

## ✨ Temel Özellikler

* **📱 Çapraz Platform (Cross-Platform):** Expo ve React Native kullanılarak hem Web hem de Mobil uyumlu kurşun geçirmez arayüz.
* **🤖 Otonom Veri Toplayıcılar (Deep Scrapers):** Python ile yazılmış arka plan scriptleri sayesinde global staj (Remotive API) ve üniversite verilerini otomatik analiz edip sisteme işler.
* **⚡ Akıllı Başvuru (Smart Apply):** Kullanıcıların yetkinlik ve proje portfolyolarını (CV Cüzdanı) hafızaya alarak şirket portalına yönlendiren "Tek Tıkla Kopyala" mimarisi.
* **📡 Canlı İstihbarat Ağı (Real-time Logs):** Öğrencilerin mülakat ve bürokrasi deneyimlerini Firebase Firestore üzerinden canlı dinleyicilerle (onSnapshot) aktaran siber akış.
* **🛡️ Siber Hijyen ve Güvenlik:** API anahtarları ve veritabanı kilitleri çevre değişkenleri (`.env`) ile korunur.

---

## 🛠️ Sistem Mimarisi & Teknoloji Yığını

| Katman | Teknoloji / Araç | Açıklama |
| :--- | :--- | :--- |
| **Frontend** | React Native, Expo, TypeScript | Çapraz platform arayüz ve navigasyon (Expo Router). |
| **Backend / DB** | Firebase (Firestore & Auth) | Gerçek zamanlı veri senkronizasyonu ve yetkilendirme. |
| **Otomasyon** | Python 3, `firebase-admin`, `requests` | Veri madenciliği ve otomatik API entegrasyon botları. |
| **Aygıt & Klipler** | `expo-clipboard`, `expo-linking` | Pano yönetimi ve güvenli dış bağlantı yönlendirmeleri. |

---

## ⚙️ Kurulum ve Çalıştırma

Projeyi yerel ortamınızda (localhost) çalıştırmak için aşağıdaki adımları izleyin:

### 1. Ön Koşullar
* Node.js (v16 veya üzeri)
* Python 3.x (Botlar için)
* Expo CLI

### 2. Kurulum
```bash
# Repoyu klonlayın
git clone [https://github.com/KULLANICI_ADIN/cybernode.git](https://github.com/KULLANICI_ADIN/cybernode.git)

# Proje dizinine girin
cd cybernode

# Bağımlılıkları yükleyin
npm install