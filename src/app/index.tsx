import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Linking, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { db } from '../firebaseConfig';

const CYBER_THEME = {
  bg: '#04070d', card: '#101520', cardInner: '#161f30', textMain: '#ffffff', textSub: '#526484', textBody: '#a3b1cc', spotifyGreen: '#1db954', neonBlue: '#00f2fe', accentRed: '#ff3b30', warningOrange: '#f59e0b', border: '#1a2336'
};

export default function Home() {
  const [activeTab, setActiveTab] = useState('HABERLER'); 
  const [logs, setLogs] = useState<any[]>([]);
  const [officialNews, setOfficialNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isOfflineMode, setIsOfflineMode] = useState(false);

  useEffect(() => {
    // 🚀 OFFLINE-FIRST: Önce cihazın yerel hafızasındaki (cache) verileri yükle
    const loadCachedData = async () => {
      try {
        const cachedNews = await AsyncStorage.getItem('@cyber_news_cache');
        const cachedLogs = await AsyncStorage.getItem('@cyber_logs_cache');
        if (cachedNews) { setOfficialNews(JSON.parse(cachedNews)); setLoading(false); setIsOfflineMode(true); }
        if (cachedLogs) { setLogs(JSON.parse(cachedLogs)); }
      } catch (e) { console.error("Cache okuma hatası", e); }
    };
    loadCachedData();

    // 🛰️ FIREBASE: Arka planda canlı veriyi çek ve hafızayı güncelle
    const qLogs = query(collection(db, 'cyber_logs'), orderBy('createdAt', 'desc'));
    const unsubLogs = onSnapshot(qLogs, (snapshot) => {
      const fetchedLogs: any[] = [];
      snapshot.forEach((doc) => { fetchedLogs.push({ id: doc.id, ...doc.data() }); });
      setLogs(fetchedLogs);
      AsyncStorage.setItem('@cyber_logs_cache', JSON.stringify(fetchedLogs)); // Cache'i güncelle
    });

    const qNews = query(collection(db, 'agenda'), orderBy('date', 'desc'));
    const unsubNews = onSnapshot(qNews, (snapshot) => {
      const fetchedNews: any[] = [];
      snapshot.forEach((doc) => { fetchedNews.push({ id: doc.id, ...doc.data() }); });
      setOfficialNews(fetchedNews);
      AsyncStorage.setItem('@cyber_news_cache', JSON.stringify(fetchedNews)); // Cache'i güncelle
      setLoading(false);
      setIsOfflineMode(false); // Yeni veri geldi, online moda geçtik
    }, (error) => {
      console.warn("Canlı veri çekilemedi, çevrimdışı arşiv gösteriliyor.");
    });

    return () => { unsubLogs(); unsubNews(); };
  }, []);

  const handleOpenURL = (url: string) => {
    if (url) Linking.openURL(url).catch(() => alert("Bağlantı açılamadı."));
  };

  const getCategoryColor = (cat: string) => {
    if (!cat) return CYBER_THEME.textSub;
    const catLower = cat.toLowerCase();
    if (catLower.includes('mülakat')) return CYBER_THEME.accentRed;
    if (catLower.includes('staj') || catLower.includes('proje')) return CYBER_THEME.spotifyGreen;
    if (catLower.includes('vize')) return CYBER_THEME.neonBlue;
    return CYBER_THEME.warningOrange;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topTabBar}>
        <TouchableOpacity style={[styles.tabBtn, activeTab === 'HABERLER' && styles.tabBtnActive]} onPress={() => setActiveTab('HABERLER')}>
          <Ionicons name="globe-outline" size={15} color={activeTab === 'HABERLER' ? CYBER_THEME.textMain : CYBER_THEME.textSub} />
          <Text style={[styles.tabBtnText, activeTab === 'HABERLER' && styles.tabBtnTextActive]}>MERKEZİ GÜNDEM</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.tabBtn, activeTab === 'DENEYİM' && styles.tabBtnActive]} onPress={() => setActiveTab('DENEYİM')}>
          <Ionicons name="people-outline" size={15} color={activeTab === 'DENEYİM' ? CYBER_THEME.textMain : CYBER_THEME.textSub} />
          <Text style={[styles.tabBtnText, activeTab === 'DENEYİM' && styles.tabBtnTextActive]}>CANLI SİNYALLER</Text>
        </TouchableOpacity>
      </View>

      {/* ⚠️ OFFLINE UYARISI */}
      {isOfflineMode && (
        <View style={styles.offlineBanner}>
          <Ionicons name="cloud-offline-outline" size={14} color="#000" />
          <Text style={styles.offlineText}>Siber Ağ Bağlantısı Koptu - Çevrimdışı Arşiv Gösteriliyor</Text>
        </View>
      )}

      {activeTab === 'HABERLER' && (
        <ScrollView style={styles.scrollLayout} showsVerticalScrollIndicator={false}>
          <View style={styles.welcomeHeader}>
            <Ionicons name="flash-outline" size={24} color={CYBER_THEME.neonBlue} />
            <View style={{ marginLeft: 12 }}>
              <Text style={styles.welcomeTitle}>KÜRESEL İSTİHBARAT</Text>
              <Text style={styles.welcomeSubtitle}>Botlar tarafından çekilen güncel hibe ve akademik bildirimler.</Text>
            </View>
          </View>

          {loading ? ( <ActivityIndicator size="large" color={CYBER_THEME.neonBlue} style={{marginTop: 40}} /> ) : officialNews.length === 0 ? (
             <View style={styles.emptyContainer}><Ionicons name="cloud-offline-outline" size={40} color={CYBER_THEME.textSub} /><Text style={styles.emptyText}>Bot henüz veri basmadı.</Text></View>
          ) : (
            officialNews.map((news) => {
              const newsColor = getCategoryColor(news.category);
              const shortSource = news.source ? news.source.substring(0, 2).toUpperCase() : 'AG';
              return (
                <TouchableOpacity key={news.id} style={styles.newsCard} activeOpacity={0.8} onPress={() => handleOpenURL(news.url)}>
                  <View style={styles.newsCardHeader}>
                    <View style={styles.sourceRow}>
                      <View style={[styles.avatarBox, { borderColor: newsColor }]}><Text style={[styles.avatarText, { color: newsColor }]}>{shortSource}</Text></View>
                      <View style={{ marginLeft: 10 }}>
                        <Text style={styles.sourceNameText}>{news.source || 'Sistem'}</Text>
                        <Text style={styles.dateText}>{news.date}</Text>
                      </View>
                    </View>
                    <View style={[styles.categoryBadge, { borderColor: newsColor }]}><Text style={[styles.categoryBadgeText, { color: newsColor }]}>{news.category}</Text></View>
                  </View>
                  <Text style={styles.newsTitle}>{news.title}</Text>
                  <Text style={styles.newsDesc}>{news.content}</Text>
                  <View style={styles.cardFooter}>
                    <Text style={styles.footerMiniText}>Siber İstihbarat Ağı</Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                      <Text style={[styles.footerMiniText, { color: CYBER_THEME.neonBlue }]}>{news.url ? 'KAYNAĞA GİT' : 'GÜVENİLİR VERİ'}</Text>
                      {news.url && <Ionicons name="open-outline" size={12} color={CYBER_THEME.neonBlue} />}
                    </View>
                  </View>
                </TouchableOpacity>
              )
            })
          )}
        </ScrollView>
      )}

      {activeTab === 'DENEYİM' && (
        <FlatList
          data={logs}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.scrollLayout}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={[styles.welcomeHeader, { borderLeftColor: CYBER_THEME.spotifyGreen }]}>
              <Ionicons name="terminal-outline" size={24} color={CYBER_THEME.spotifyGreen} />
              <View style={{ marginLeft: 12 }}>
                <Text style={styles.welcomeTitle}>SİBER AKIŞ MERKEZİ</Text>
                <Text style={styles.welcomeSubtitle}>Öğrencilerin bıraktığı doğrulanmış mülakat logları.</Text>
              </View>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}><Ionicons name="cloud-offline-outline" size={40} color={CYBER_THEME.textSub} /><Text style={styles.emptyText}>Ağda henüz aktif veri logu bulunmuyor.</Text></View>
          }
          renderItem={({ item }) => {
            const catColor = CYBER_THEME.spotifyGreen;
            return (
              <View style={[styles.feedCard, { borderLeftColor: catColor }]}>
                <View style={styles.cardTop}>
                  <View style={[styles.categoryBadge, { borderColor: catColor }]}><Text style={[styles.categoryBadgeText, { color: catColor }]}>LOG</Text></View>
                  <Text style={styles.cardAuthor}>@{item.authorEmail ? item.authorEmail.split('@')[0] : 'anonim'}</Text>
                </View>
                <Text style={styles.newsTitle}>{item.title}</Text>
                <Text style={styles.cardBody}>{item.content}</Text>
                <View style={styles.cardFooter}>
                  <View style={styles.likeSection}><Ionicons name="shield-checkmark" size={14} color={CYBER_THEME.spotifyGreen} /><Text style={styles.footerMiniText}>Güvenli Sinyal</Text></View>
                </View>
              </View>
            );
          }}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: CYBER_THEME.bg },
  scrollLayout: { paddingHorizontal: 25, paddingBottom: 40 },
  topTabBar: { flexDirection: 'row', marginHorizontal: 25, marginTop: 15, marginBottom: 10, backgroundColor: CYBER_THEME.card, borderRadius: 8, padding: 4, borderWidth: 1, borderColor: CYBER_THEME.border },
  tabBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 10, gap: 6, borderRadius: 6 },
  tabBtnActive: { backgroundColor: CYBER_THEME.cardInner },
  tabBtnText: { color: CYBER_THEME.textSub, fontSize: 11, fontWeight: '800' },
  tabBtnTextActive: { color: CYBER_THEME.textMain },
  
  // Offline Banner
  offlineBanner: { backgroundColor: CYBER_THEME.warningOrange, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 6, gap: 8, marginHorizontal: 25, borderRadius: 4, marginBottom: 10 },
  offlineText: { color: '#000', fontSize: 10, fontWeight: 'bold' },

  welcomeHeader: { flexDirection: 'row', alignItems: 'center', marginTop: 15, marginBottom: 25, borderLeftWidth: 3, borderLeftColor: CYBER_THEME.neonBlue, paddingLeft: 15 },
  welcomeTitle: { color: CYBER_THEME.textMain, fontSize: 17, fontWeight: '900', letterSpacing: 1 },
  welcomeSubtitle: { color: CYBER_THEME.textBody, fontSize: 11, fontWeight: '500', marginTop: 3 },
  newsCard: { backgroundColor: CYBER_THEME.card, borderRadius: 12, borderWidth: 1, borderColor: CYBER_THEME.border, marginBottom: 15, padding: 20 },
  newsCardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  sourceRow: { flexDirection: 'row', alignItems: 'center', flex: 1, marginRight: 10 },
  avatarBox: { width: 36, height: 36, borderRadius: 6, borderWidth: 1, backgroundColor: '#070b12', justifyContent: 'center', alignItems: 'center' },
  avatarText: { fontSize: 12, fontWeight: '900' },
  sourceNameText: { color: '#fff', fontSize: 13, fontWeight: '800' },
  dateText: { color: CYBER_THEME.textSub, fontSize: 11, fontWeight: '600', marginTop: 2 },
  categoryBadge: { borderWidth: 1, paddingVertical: 4, paddingHorizontal: 8, borderRadius: 4, backgroundColor: '#070b12' },
  categoryBadgeText: { fontSize: 8, fontWeight: '900', letterSpacing: 0.5 },
  newsTitle: { color: '#fff', fontSize: 14, fontWeight: '800', marginBottom: 8, lineHeight: 21 },
  newsDesc: { color: CYBER_THEME.textBody, fontSize: 12, lineHeight: 18, marginBottom: 10 },
  feedCard: { backgroundColor: CYBER_THEME.card, padding: 20, borderRadius: 12, borderWidth: 1, borderColor: CYBER_THEME.border, marginBottom: 15, borderLeftWidth: 4 },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  cardAuthor: { color: CYBER_THEME.textSub, fontSize: 11, fontWeight: '700' },
  cardBody: { color: CYBER_THEME.textBody, fontSize: 12, lineHeight: 19 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: CYBER_THEME.border },
  likeSection: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  footerMiniText: { color: CYBER_THEME.textSub, fontSize: 11, fontWeight: '600' },
  emptyContainer: { alignItems: 'center', justifyContent: 'center', marginTop: 80, gap: 10 },
  emptyText: { color: CYBER_THEME.textMain, fontSize: 14, fontWeight: '800' }
});