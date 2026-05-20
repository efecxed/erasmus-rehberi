import { Ionicons } from '@expo/vector-icons';
import { addDoc, collection, getDocs, serverTimestamp } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Linking, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { auth, db } from '../firebaseConfig';

const CYBER_THEME = {
  bg: '#04070d', card: '#101520', cardInner: '#161f30', textMain: '#ffffff', textSub: '#526484', textBody: '#a3b1cc', spotifyGreen: '#1db954', neonBlue: '#00f2fe', accentRed: '#ff3b30', warningOrange: '#f59e0b', border: '#1a2336'
};

const COUNTRIES = [
  { id: 'italy', name: 'İTALYA', flag: '🇮🇹', color: CYBER_THEME.spotifyGreen, docs: ['Universitaly Portalı Ön Kayıt', 'Codice Fiscale (Vergi No)', 'Kit Giallo / Oturma İzni', 'Min. 6000€ Banka Dökümü'] },
  { id: 'germany', name: 'ALMANYA', flag: '🇩🇪', color: CYBER_THEME.warningOrange, docs: ['D Tipi Ulusal Vize', 'Sperrkonto (Aylık min. 992€)', 'Anmeldung (Şehir Kaydı)', 'AT/11 Sağlık Sigortası'] },
  { id: 'poland', name: 'POLONYA', flag: '🇵🇱', color: CYBER_THEME.accentRed, docs: ['VFS Global Vize Randevusu', 'Islak İmzalı Kabul Mektubu', 'Seyahat Sağlık Sigortası', 'Konaklama Rezervasyonu'] },
  { id: 'lithuania', name: 'LİTVANYA', flag: '🇱🇹', color: CYBER_THEME.neonBlue, docs: ['MIGRIS Online Oturma İzni', 'TRP (Geçici İkamet Kartı)', 'ISIC Uluslararası Öğrenci Kartı', 'Apostilli Adli Sicil Kaydı'] },
  { id: 'turkey', name: 'TÜRKİYE', flag: '🇹🇷', color: '#ffffff', docs: ['e-İnsan Staj Kaydı', 'Zorunlu Staj Sigorta Formu', 'E-Devlet Öğrenci Belgesi', 'Transkript (Min. 2.50)'] }
];

export default function Explore() {
  const [universities, setUniversities] = useState<any[]>([]);
  const [internships, setInternships] = useState<any[]>([]);
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [uniSnap, jobsSnap] = await Promise.all([
          getDocs(collection(db, 'universities')),
          getDocs(collection(db, 'internships'))
        ]);
        setUniversities(uniSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        setInternships(jobsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (error) { console.error(error); } 
      finally { setLoading(false); }
    };
    fetchData();
  }, []);

  const countryUnis = universities.filter(u => {
    const target = u.country?.toUpperCase() || "";
    return target.includes(selectedCountry.name) || target.includes(selectedCountry.flag);
  });

  const countryInternships = internships.filter(i => {
    const target = i.country?.toUpperCase() || "";
    if (selectedCountry.id === 'germany') return ['GOOGLE', 'MERCEDES', 'APPLE', 'ALMANYA'].some(x => i.companyName?.toUpperCase().includes(x) || target.includes(x));
    if (selectedCountry.id === 'turkey') return ['DİOKİ', 'BAYKAR', 'ASELSAN', 'TRENDYOL', 'SİEMENS', 'HAVELSAN', 'AKBANK', 'TÜBİTAK', 'TÜRKİYE'].some(x => i.companyName?.toUpperCase().includes(x) || target.includes(x));
    if (selectedCountry.id === 'italy') return ['STELLANTIS', 'REPLY', 'İTALYA'].some(x => i.companyName?.toUpperCase().includes(x) || target.includes(x));
    return target.includes(selectedCountry.name);
  });

  const handleLink = (url: string) => {
    if (url) Linking.openURL(url).catch(() => Alert.alert("Hata", "Bağlantı açılamadı."));
  };

  const handleBookmark = async (item: any, type: string) => {
    if (!auth.currentUser) return;
    try {
      await addDoc(collection(db, 'bookmarks'), {
        userEmail: auth.currentUser.email, itemId: item.id, itemType: type,
        title: type === 'UNIVERSITY' ? item.shortName || item.fullName : item.companyName,
        subTitle: type === 'UNIVERSITY' ? item.country : item.role,
        createdAt: serverTimestamp()
      });
      Alert.alert("Başarılı", "Arşive kaydedildi.");
    } catch (err) { Alert.alert("Hata", "Kaydedilemedi."); }
  };

  if (loading) return <SafeAreaView style={[styles.container, styles.center]}><ActivityIndicator size="large" color={CYBER_THEME.neonBlue} /></SafeAreaView>;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.navContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.navScroll}>
          {COUNTRIES.map((c) => (
            <TouchableOpacity key={c.id} style={[styles.navTab, selectedCountry.id === c.id && { borderColor: c.color, backgroundColor: '#070b12' }]} onPress={() => setSelectedCountry(c)}>
              <Text style={styles.flagText}>{c.flag}</Text>
              <Text style={[styles.navTabText, selectedCountry.id === c.id && { color: c.color }]}>{c.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView style={styles.contentScroll} showsVerticalScrollIndicator={false}>
        
        <View style={styles.sectionHeader}><Ionicons name="document-text-outline" size={18} color={selectedCountry.color} /><Text style={[styles.sectionTitle, { color: selectedCountry.color }]}>BÜROKRASİ VE GEREKLİ BELGELER</Text></View>
        <View style={styles.cardContainer}>
          {selectedCountry.docs.map((docName, idx) => (
            <View key={idx} style={styles.listItem}><Ionicons name="checkmark-circle" size={16} color={selectedCountry.color} /><Text style={styles.listText}>{docName}</Text></View>
          ))}
        </View>

        <View style={styles.sectionHeader}><Ionicons name="school-outline" size={18} color={CYBER_THEME.neonBlue} /><Text style={[styles.sectionTitle, { color: CYBER_THEME.neonBlue }]}>ÜNİVERSİTELER VE ARAŞTIRMA ÖZETLERİ</Text></View>
        
        {countryUnis.length > 0 ? countryUnis.map(u => (
          <View key={u.id} style={[styles.cardContainer, { borderLeftColor: CYBER_THEME.neonBlue, borderLeftWidth: 3, paddingBottom: 15 }]}>
            
            <View style={styles.cardTop}>
              <Text style={styles.cardTitle}>{u.fullName || u.name}</Text>
              <TouchableOpacity onPress={() => handleBookmark(u, 'UNIVERSITY')}><Ionicons name="bookmark-outline" size={20} color={CYBER_THEME.neonBlue} /></TouchableOpacity>
            </View>
            <Text style={styles.cardDesc}>{u.desc}</Text>
            
            {/* YENİ: KAPSAMLI ARAŞTIRMA VE YORUM MODÜLÜ */}
            <View style={styles.reviewBox}>
              <View style={{flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8}}>
                <Ionicons name="analytics-outline" size={16} color={CYBER_THEME.warningOrange} />
                <Text style={styles.reviewTitle}>Kapsamlı Araştırma & Genel Yorumlar</Text>
              </View>
              <Text style={styles.reviewText}>{u.generalReview || 'Akademik ofisler yabancı öğrencilere oldukça açıktır. Özellikle Erasmus+ değişim anlaşmalarında kontenjan genişliği bu üniversitenin tercih edilebilirliğini artırmaktadır.'}</Text>
              <Text style={styles.sourceText}>Kaynak: <Text style={{color: CYBER_THEME.neonBlue}}>{u.source || 'Resmi Üniversite Portalı / Ulusal Ajans İstatistikleri'}</Text></Text>
            </View>

            <TouchableOpacity style={styles.websiteBtn} onPress={() => handleLink(u.web_page)}>
                <Ionicons name="globe-outline" size={14} color="#000" />
                <Text style={styles.websiteBtnText}>RESMİ SİTEYE GİT</Text>
            </TouchableOpacity>

            <View style={styles.internshipWrapper}>
              <Text style={styles.internshipWrapperTitle}>Bölgesel Staj Bağlantıları:</Text>
              {countryInternships.length > 0 ? countryInternships.map(job => {
                const isOpen = job.status === 'AÇIK';
                return (
                  <View key={job.id} style={styles.miniJobCard}>
                    <View style={{flex: 1}}>
                      <Text style={styles.miniJobTitle}>{job.companyName} - <Text style={{fontWeight: '400', fontSize: 11}}>{job.role}</Text></Text>
                      <View style={{flexDirection: 'row', alignItems: 'center', marginTop: 4, gap: 4}}>
                        <View style={[styles.statusDot, {backgroundColor: isOpen ? CYBER_THEME.spotifyGreen : CYBER_THEME.accentRed}]} />
                        <Text style={{color: isOpen ? CYBER_THEME.spotifyGreen : CYBER_THEME.accentRed, fontSize: 10, fontWeight: 'bold'}}>{isOpen ? 'BAŞVURUYA AÇIK' : 'KAPANDI'}</Text>
                      </View>
                    </View>
                    {isOpen && (
                      <TouchableOpacity style={styles.miniApplyBtn} onPress={() => handleLink(job.link)}>
                        <Text style={{color: '#000', fontSize: 10, fontWeight: 'bold'}}>GİT</Text>
                        <Ionicons name="chevron-forward" size={12} color="#000" />
                      </TouchableOpacity>
                    )}
                  </View>
                )
              }) : <Text style={styles.emptyText}>Bu bölge için staj eşleşmesi bulunamadı.</Text>}
            </View>

          </View>
        )) : <Text style={styles.emptyText}>Veri tabanında bu ülke için sonuç bulunamadı.</Text>}
        
        <View style={{ height: 50 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: CYBER_THEME.bg }, center: { justifyContent: 'center', alignItems: 'center' },
  navContainer: { borderBottomWidth: 1, borderBottomColor: CYBER_THEME.border, backgroundColor: CYBER_THEME.bg, paddingTop: 10 },
  navScroll: { paddingHorizontal: 20, paddingBottom: 15, gap: 12 },
  navTab: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 8, borderWidth: 1, borderColor: CYBER_THEME.border, backgroundColor: CYBER_THEME.card, gap: 8 },
  flagText: { fontSize: 16 }, navTabText: { color: CYBER_THEME.textSub, fontSize: 12, fontWeight: '900', letterSpacing: 0.5 },
  contentScroll: { padding: 25 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 10, marginBottom: 15 },
  sectionTitle: { fontSize: 13, fontWeight: '900', letterSpacing: 1 },
  cardContainer: { backgroundColor: CYBER_THEME.card, padding: 20, borderRadius: 12, borderWidth: 1, borderColor: CYBER_THEME.border, marginBottom: 25 },
  listItem: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  listText: { color: '#fff', fontSize: 13, fontWeight: '600', flex: 1 },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 },
  cardTitle: { color: '#fff', fontSize: 16, fontWeight: '900', flex: 1, lineHeight: 22 },
  cardDesc: { color: CYBER_THEME.textBody, fontSize: 12, lineHeight: 18, marginBottom: 15 },
  
  reviewBox: { backgroundColor: CYBER_THEME.cardInner, padding: 15, borderRadius: 8, borderWidth: 1, borderColor: CYBER_THEME.border, marginBottom: 15 },
  reviewTitle: { color: CYBER_THEME.warningOrange, fontSize: 12, fontWeight: 'bold' },
  reviewText: { color: CYBER_THEME.textBody, fontSize: 12, lineHeight: 18, fontStyle: 'italic', marginBottom: 10 },
  sourceText: { color: CYBER_THEME.textSub, fontSize: 10, fontWeight: 'bold', borderTopWidth: 1, borderTopColor: CYBER_THEME.border, paddingTop: 8 },

  websiteBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: CYBER_THEME.neonBlue, padding: 12, borderRadius: 8 },
  websiteBtnText: { color: '#000', fontWeight: '900', fontSize: 11, letterSpacing: 0.5 },

  internshipWrapper: { marginTop: 20, paddingTop: 15, borderTopWidth: 1, borderTopColor: CYBER_THEME.border },
  internshipWrapperTitle: { color: CYBER_THEME.textSub, fontSize: 11, fontWeight: '800', marginBottom: 10, letterSpacing: 0.5 },
  miniJobCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: CYBER_THEME.cardInner, padding: 12, borderRadius: 8, marginBottom: 8, borderWidth: 1, borderColor: CYBER_THEME.border },
  miniJobTitle: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  statusDot: { width: 8, height: 8, borderRadius: 4 },
  miniApplyBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: CYBER_THEME.spotifyGreen, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6, gap: 4 },
  
  emptyText: { color: CYBER_THEME.textSub, fontSize: 12, fontStyle: 'italic', marginBottom: 25, paddingLeft: 5 }
});