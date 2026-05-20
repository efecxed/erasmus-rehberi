import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { collection, doc, getDoc, getDocs } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Linking, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { auth, db } from '../firebaseConfig';

const CYBER_THEME = { bg: '#04070d', card: '#101520', cardInner: '#161f30', textMain: '#ffffff', textSub: '#526484', textBody: '#a3b1cc', spotifyGreen: '#1db954', neonBlue: '#00f2fe', accentRed: '#ff3b30', warningOrange: '#f59e0b', border: '#1a2336' };

export default function Tools() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDept, setSelectedDept] = useState('HEPSİ');

  const departments = ['HEPSİ', 'Yazılım', 'Bilgisayar', 'Elektrik', 'Endüstri', 'Ağ'];

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'internships'));
        const jobList: any[] = [];
        querySnapshot.forEach((doc) => { jobList.push({ id: doc.id, ...doc.data() }); });
        setJobs(jobList); setFilteredJobs(jobList);
      } catch (error) { console.error(error); } finally { setLoading(false); }
    };
    fetchJobs();
  }, []);

  const handleFilter = (dept: string) => {
    setSelectedDept(dept);
    if (dept === 'HEPSİ') { setFilteredJobs(jobs); } 
    else { setFilteredJobs(jobs.filter(job => (job.department || "").toLowerCase().includes(dept.toLowerCase()))); }
  };

  const handleSmartApply = async (jobLink: string) => {
    if (!auth.currentUser || !jobLink) return;
    try {
      const cvDoc = await getDoc(doc(db, 'user_cvs', auth.currentUser.email || ''));
      if (cvDoc.exists()) {
        const data = cvDoc.data();
        const copyText = `Yetkinlikler: ${data.skills}\nGitHub: ${data.github}\nDeneyim: ${data.experience}`;
        await Clipboard.setStringAsync(copyText);
        if (Platform.OS === 'web') {
           alert("CV verileriniz panoya kopyalandı! Başvuru formuna Ctrl+V ile yapıştırabilirsiniz.");
           Linking.openURL(jobLink);
        } else {
           Alert.alert("Akıllı Başvuru", "CV verileriniz kopyalandı.", [{ text: "Siteye Git", onPress: () => Linking.openURL(jobLink) }]);
        }
      } else {
        Linking.openURL(jobLink);
      }
    } catch (e) { Linking.openURL(jobLink); }
  };

  const openJobs = filteredJobs.filter(job => job.status === 'AÇIK');
  const closedJobs = filteredJobs.filter(job => job.status !== 'AÇIK');

  if (loading) return <SafeAreaView style={[styles.container, {justifyContent: 'center', alignItems:'center'}]}><ActivityIndicator size="large" color={CYBER_THEME.spotifyGreen} /></SafeAreaView>;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerRow}>
        <Ionicons name="hardware-chip-outline" size={26} color={CYBER_THEME.spotifyGreen} />
        <View style={{ marginLeft: 12 }}>
          <Text style={styles.pageTitle}>KARİYER & PROJE MERKEZİ</Text>
          <Text style={styles.pageSubtitle}>CV Optimizasyonu ve Aktif Staj İlanları</Text>
        </View>
      </View>

      <View style={styles.filterWrapper}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
          {departments.map((dept) => (
            <TouchableOpacity key={dept} style={[styles.filterTab, selectedDept === dept && styles.filterTabActive]} onPress={() => handleFilter(dept)}>
              <Text style={[styles.filterTabText, selectedDept === dept && styles.filterTabTextActive]}>{dept.toUpperCase()}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView style={styles.scrollLayout} showsVerticalScrollIndicator={false}>
        
        {/* 🎓 KARİYER AKADEMİSİ (YENİ MODÜL) */}
        {selectedDept === 'HEPSİ' && (
          <View style={{marginBottom: 25}}>
            <Text style={styles.groupTitle}><Ionicons name="bulb-outline" size={14} color={CYBER_THEME.spotifyGreen} /> KARİYER AKADEMİSİ</Text>
            
            <View style={styles.academyBox}>
              <View style={styles.academyHeader}><Ionicons name="rocket-outline" size={18} color={CYBER_THEME.neonBlue} /><Text style={styles.academyTitle}>TÜBİTAK 2209-A & ÜNİ-DES Proje Fikirleri</Text></View>
              <Text style={styles.academyText}>• <Text style={{color: '#fff', fontWeight: 'bold'}}>Fikir 1:</Text> Unity ve C# kullanarak 2.5D İzometrik tabanlı, endüstriyel tesis simülasyonu ve iş güvenliği eğitim modülü. (ÜNİ-DES şirket eşleşmesi için mükemmeldir).</Text>
              <Text style={styles.academyText}>• <Text style={{color: '#fff', fontWeight: 'bold'}}>Fikir 2:</Text> Fabrika ağ altyapıları (Petrokimya vb.) için Python tabanlı anormallik tespit scripti. (TÜBİTAK 2209-A için yüksek onay oranı).</Text>
            </View>

            <View style={styles.academyBox}>
              <View style={styles.academyHeader}><Ionicons name="document-text-outline" size={18} color={CYBER_THEME.warningOrange} /><Text style={[styles.academyTitle, {color: CYBER_THEME.warningOrange}]}>Yapay Zeka (ATS) Dostu CV Hazırlama</Text></View>
              <Text style={styles.academyText}>1. <Text style={{color: '#fff', fontWeight: 'bold'}}>Sade Tasarım:</Text> Canva'daki şekilli, grafikli CV'leri unut. Şirket robotları (ATS) düz metin okur. Harvard formatı (siyah-beyaz, düz çizgi) kullan.</Text>
              <Text style={styles.academyText}>2. <Text style={{color: '#fff', fontWeight: 'bold'}}>STAR Metodu:</Text> Deneyimlerini "Situation, Task, Action, Result" şeklinde yaz. Örn: "Altyapı sisteminde ağ topolojisini optimize ederek veri iletim hızını %15 artırdım."</Text>
              <Text style={styles.academyText}>3. <Text style={{color: '#fff', fontWeight: 'bold'}}>Açık Kaynak:</Text> Unity, C++ veya Python ile yazdığın en ufak projeyi bile GitHub'a yükleyip linkini ekle.</Text>
            </View>
          </View>
        )}

        {/* STAJ İLANLARI */}
        {openJobs.length > 0 && (
          <>
            <Text style={styles.groupTitle}><Ionicons name="radio-button-on" color={CYBER_THEME.spotifyGreen} /> AÇIK BAŞVURULAR</Text>
            {openJobs.map(job => (
              <View key={job.id} style={styles.jobCard}>
                <View style={styles.cardHeader}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                    <View style={[styles.avatarBox, { borderColor: CYBER_THEME.spotifyGreen }]}><Text style={[styles.avatarText, { color: CYBER_THEME.spotifyGreen }]}>{job.shortName}</Text></View>
                    <View style={{ marginLeft: 12, flex: 1 }}>
                      <Text style={styles.companyNameText}>{job.companyName}</Text>
                      <Text style={styles.periodText}>{job.period}</Text>
                    </View>
                  </View>
                </View>
                <Text style={styles.roleTitle}>{job.role}</Text>
                
                <View style={styles.guideBox}>
                  <View style={{flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4}}><Ionicons name="people-circle-outline" size={16} color={CYBER_THEME.neonBlue} /><Text style={{color: CYBER_THEME.neonBlue, fontSize: 12, fontWeight: 'bold'}}>Uygunluk</Text></View>
                  <Text style={styles.guideText}>{job.eligibility}</Text>
                </View>

                <TouchableOpacity style={styles.applyBtn} onPress={() => handleSmartApply(job.link)}>
                  <Ionicons name="flash" size={14} color="#000" style={{marginRight: 6}} />
                  <Text style={styles.applyBtnText}>AKILLI BAŞVURU İLE GİT</Text>
                </TouchableOpacity>
              </View>
            ))}
          </>
        )}
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: CYBER_THEME.bg },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginTop: 20, marginBottom: 15, marginHorizontal: 25, borderLeftWidth: 3, borderLeftColor: CYBER_THEME.spotifyGreen, paddingLeft: 15 },
  pageTitle: { color: CYBER_THEME.textMain, fontSize: 18, fontWeight: '900' },
  pageSubtitle: { color: CYBER_THEME.textBody, fontSize: 11, marginTop: 3 },
  filterWrapper: { borderBottomWidth: 1, borderBottomColor: CYBER_THEME.border, paddingBottom: 15, marginBottom: 15 },
  filterScroll: { paddingHorizontal: 25, gap: 10 },
  filterTab: { backgroundColor: CYBER_THEME.card, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 6, borderWidth: 1, borderColor: CYBER_THEME.border },
  filterTabActive: { borderColor: CYBER_THEME.spotifyGreen, backgroundColor: '#071710' },
  filterTabText: { color: CYBER_THEME.textSub, fontSize: 10, fontWeight: '900' },
  filterTabTextActive: { color: CYBER_THEME.spotifyGreen },
  scrollLayout: { paddingHorizontal: 25 },
  groupTitle: { color: CYBER_THEME.spotifyGreen, fontSize: 13, fontWeight: '900', marginBottom: 15, letterSpacing: 1 },
  
  // Akademi Stilleri
  academyBox: { backgroundColor: CYBER_THEME.cardInner, padding: 16, borderRadius: 10, borderWidth: 1, borderColor: CYBER_THEME.border, marginBottom: 12 },
  academyHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  academyTitle: { color: CYBER_THEME.neonBlue, fontSize: 13, fontWeight: '900' },
  academyText: { color: CYBER_THEME.textBody, fontSize: 12, lineHeight: 18, marginBottom: 8 },

  jobCard: { backgroundColor: CYBER_THEME.card, borderRadius: 12, borderWidth: 1, borderColor: CYBER_THEME.spotifyGreen, padding: 20, marginBottom: 15 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  avatarBox: { width: 38, height: 38, borderRadius: 8, borderWidth: 1, backgroundColor: '#070b12', justifyContent: 'center', alignItems: 'center' },
  avatarText: { fontSize: 11, fontWeight: '900' },
  companyNameText: { color: '#fff', fontSize: 15, fontWeight: '900' },
  periodText: { color: CYBER_THEME.textSub, fontSize: 11, marginTop: 4, fontWeight: '700' },
  roleTitle: { color: '#fff', fontSize: 15, fontWeight: '700', marginBottom: 12 },
  
  guideBox: { backgroundColor: CYBER_THEME.cardInner, padding: 12, borderRadius: 8, borderWidth: 1, borderColor: CYBER_THEME.border, marginBottom: 15 },
  guideText: { color: CYBER_THEME.textBody, fontSize: 11, lineHeight: 16 },

  applyBtn: { flexDirection: 'row', justifyContent: 'center', padding: 12, borderRadius: 8, alignItems: 'center', backgroundColor: CYBER_THEME.warningOrange },
  applyBtnText: { fontWeight: '900', fontSize: 11, color: '#000' }
});