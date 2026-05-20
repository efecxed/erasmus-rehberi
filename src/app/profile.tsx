import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { signOut } from 'firebase/auth';
import { collection, deleteDoc, doc, getDoc, onSnapshot, query, setDoc, updateDoc, where } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { auth, db } from '../firebaseConfig';

const CYBER_THEME = { bg: '#04070d', card: '#101520', cardInner: '#161f30', textMain: '#ffffff', textSub: '#526484', textBody: '#a3b1cc', spotifyGreen: '#1db954', neonBlue: '#00f2fe', accentRed: '#ff3b30', warningOrange: '#f59e0b', border: '#1a2336' };

export default function Profile() {
  const router = useRouter();
  const [myLogs, setMyLogs] = useState<any[]>([]);
  const [savedItems, setSavedItems] = useState<any[]>([]);
  const [reputationScore, setReputationScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('LOGLAR');

  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editLogId, setEditLogId] = useState('');
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');

  // 🚀 CV CÜZDANI STATE'LERİ
  const [cvData, setCvData] = useState({ skills: '', github: '', portfolio: '', experience: '' });
  const [cvSaving, setCvSaving] = useState(false);

  const userEmail = auth.currentUser?.email || 'anon@edu.tr';
  const username = userEmail.split('@')[0];

  useEffect(() => {
    if (!auth.currentUser) return;
    
    const unsubLogs = onSnapshot(query(collection(db, 'cyber_logs'), where('authorEmail', '==', userEmail)), (snapshot) => {
      const logs: any[] = [];
      let totalLikes = 0;
      snapshot.forEach((doc) => { logs.push({ id: doc.id, ...doc.data() }); totalLikes += (doc.data().likes || 0); });
      setMyLogs(logs); setReputationScore(totalLikes * 10 + 50);
    });

    const unsubSaved = onSnapshot(query(collection(db, 'bookmarks'), where('userEmail', '==', userEmail)), (snapshot) => {
      const saved: any[] = [];
      snapshot.forEach((doc) => { saved.push({ id: doc.id, ...doc.data() }); });
      setSavedItems(saved);
    });

    // CV VERİSİNİ ÇEK
    const fetchCV = async () => {
      const cvDoc = await getDoc(doc(db, 'user_cvs', userEmail));
      if (cvDoc.exists()) setCvData(cvDoc.data() as any);
      setLoading(false);
    };
    fetchCV();

    return () => { unsubLogs(); unsubSaved(); };
  }, [userEmail]);

  const handleLogout = async () => {
    if (Platform.OS === 'web') {
      if (window.confirm("Ağdan çıkış yapmak istediğinize emin misiniz?")) { await signOut(auth); router.replace('/login'); }
    } else {
      Alert.alert("Çıkış", "Bağlantıyı kesmek ister misiniz?", [{ text: "İptal", style: "cancel" }, { text: "Çıkış", style: "destructive", onPress: async () => { await signOut(auth); router.replace('/login'); } }]);
    }
  };

  const handleDeleteLog = async (id: string) => {
    if (Platform.OS === 'web') {
      if (window.confirm("Bu logu kalıcı olarak silmek istiyor musun?")) await deleteDoc(doc(db, 'cyber_logs', id));
    } else { Alert.alert("Sil", "Emin misin?", [{ text: "İptal", style: "cancel" }, { text: "Sil", style: "destructive", onPress: async () => await deleteDoc(doc(db, 'cyber_logs', id)) }]); }
  };

  const openEditModal = (log: any) => { setEditLogId(log.id); setEditTitle(log.title); setEditContent(log.content); setEditModalVisible(true); };
  const saveEdit = async () => {
    try {
      if (!editTitle || !editContent) return;
      await updateDoc(doc(db, 'cyber_logs', editLogId), { title: editTitle, content: editContent });
      setEditModalVisible(false);
    } catch (err) { if(Platform.OS === 'web') alert("Düzenleme kaydedilemedi."); }
  };

  // 💾 CV CÜZDANINI KAYDET
  const handleSaveCV = async () => {
    setCvSaving(true);
    try {
      await setDoc(doc(db, 'user_cvs', userEmail), cvData);
      if (Platform.OS === 'web') alert("CV Cüzdanınız siber ağa başarıyla entegre edildi.");
      else Alert.alert("Başarılı", "CV verileriniz kaydedildi. Artık tek tıkla başvurabilirsiniz.");
    } catch (error) {
      if (Platform.OS === 'web') alert("Kayıt hatası.");
    } finally { setCvSaving(false); }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.topBarUsername}>@{username}</Text>
        <TouchableOpacity onPress={handleLogout}><Ionicons name="log-out-outline" size={24} color={CYBER_THEME.accentRed} /></TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.profileHeader}>
          <View style={styles.avatar}><Text style={styles.avatarText}>{username.charAt(0).toUpperCase()}</Text></View>
          <View style={styles.statsContainer}>
            <View style={styles.statBox}><Text style={styles.statNumber}>{myLogs.length}</Text><Text style={styles.statLabel}>Sinyal</Text></View>
            <View style={styles.statBox}><Text style={styles.statNumber}>{reputationScore}</Text><Text style={styles.statLabel}>Güven</Text></View>
            <View style={styles.statBox}><Text style={styles.statNumber}>3. Sınıf</Text><Text style={styles.statLabel}>Seviye</Text></View>
          </View>
        </View>

        <View style={styles.bioContainer}>
          <Text style={styles.bioName}>{userEmail}</Text>
          <Text style={styles.bioDesc}>Bilgisayar Mühendisliği Öğrencisi | Siber İstihbarat Ağı 📡</Text>
        </View>

        {/* 3'LÜ SEKME YAPISI */}
        <View style={styles.tabRow}>
          <TouchableOpacity style={[styles.tabBtn, activeTab === 'LOGLAR' && styles.tabBtnActive]} onPress={() => setActiveTab('LOGLAR')}>
            <Ionicons name="grid-outline" size={16} color={activeTab === 'LOGLAR' ? CYBER_THEME.spotifyGreen : CYBER_THEME.textSub} />
            <Text style={[styles.tabText, activeTab === 'LOGLAR' && styles.tabTextActive]}>LOGLAR</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.tabBtn, activeTab === 'KAYDEDİLENLER' && styles.tabBtnActive]} onPress={() => setActiveTab('KAYDEDİLENLER')}>
            <Ionicons name="bookmark-outline" size={16} color={activeTab === 'KAYDEDİLENLER' ? CYBER_THEME.spotifyGreen : CYBER_THEME.textSub} />
            <Text style={[styles.tabText, activeTab === 'KAYDEDİLENLER' && styles.tabTextActive]}>ARŞİV</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.tabBtn, activeTab === 'CV' && styles.tabBtnActive]} onPress={() => setActiveTab('CV')}>
            <Ionicons name="document-text-outline" size={16} color={activeTab === 'CV' ? CYBER_THEME.warningOrange : CYBER_THEME.textSub} />
            <Text style={[styles.tabText, activeTab === 'CV' && {color: CYBER_THEME.warningOrange}]}>CV CÜZDANI</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.contentArea}>
          {loading ? <ActivityIndicator size="large" color={CYBER_THEME.spotifyGreen} /> : 
          
          activeTab === 'CV' ? (
            <View style={styles.cvContainer}>
                <Text style={styles.cvHeader}>TEK TIKLA BAŞVURU İÇİN VERİLERİNİZİ GİRİN</Text>
                
                <Text style={styles.inputLabel}>Yazılım & Dil Yetkinlikleri</Text>
                <TextInput style={styles.input} placeholder="Örn: Python, Unity, C#, C++, B2 İngilizce..." placeholderTextColor={CYBER_THEME.textSub} value={cvData.skills} onChangeText={(t) => setCvData({...cvData, skills: t})} />
                
                <Text style={styles.inputLabel}>GitHub & Kod Depoları</Text>
                <TextInput style={styles.input} placeholder="github.com/kullaniciadi" placeholderTextColor={CYBER_THEME.textSub} value={cvData.github} onChangeText={(t) => setCvData({...cvData, github: t})} />
                
                <Text style={styles.inputLabel}>Geçmiş Staj / Deneyim / Proje</Text>
                <TextInput style={[styles.input, {height: 80, textAlignVertical: 'top'}]} multiline placeholder="Örn: Saatleri Ayarlama Enstitüsü oyunu geliştiricisi..." placeholderTextColor={CYBER_THEME.textSub} value={cvData.experience} onChangeText={(t) => setCvData({...cvData, experience: t})} />
                
                <TouchableOpacity style={styles.saveCvBtn} onPress={handleSaveCV} disabled={cvSaving}>
                    {cvSaving ? <ActivityIndicator color="#000" /> : <Text style={styles.saveCvBtnText}>CÜZDANA KAYDET VE ŞİFRELE</Text>}
                </TouchableOpacity>
            </View>
          )
          
          : activeTab === 'LOGLAR' ? (
            myLogs.length === 0 ? <Text style={styles.emptyText}>Henüz sinyal gönderilmedi.</Text> : (
              myLogs.map(log => (
                <View key={log.id} style={styles.itemCard}>
                  <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8}}>
                    <Text style={[styles.itemTitle, {flex: 1, paddingRight: 10}]}>{log.title}</Text>
                    <View style={{flexDirection: 'row', gap: 15}}>
                      <TouchableOpacity onPress={() => openEditModal(log)}><Ionicons name="pencil" size={18} color={CYBER_THEME.warningOrange}/></TouchableOpacity>
                      <TouchableOpacity onPress={() => handleDeleteLog(log.id)}><Ionicons name="trash" size={18} color={CYBER_THEME.accentRed}/></TouchableOpacity>
                    </View>
                  </View>
                  <Text style={styles.itemBody}>{log.content}</Text>
                  <Text style={styles.itemFooter}>❤️ {log.likes || 0} Güven Puanı</Text>
                </View>
              ))
            )
          ) : (
            savedItems.length === 0 ? <Text style={styles.emptyText}>Arşiviniz boş.</Text> : (
              savedItems.map(item => (
                <View key={item.id} style={[styles.itemCard, {borderLeftColor: CYBER_THEME.neonBlue}]}>
                  <View style={{flexDirection:'row', justifyContent:'space-between', marginBottom: 5}}>
                    <Text style={[styles.itemTitle, {color: CYBER_THEME.neonBlue, flex: 1}]}>{item.title}</Text>
                    <Text style={{color: CYBER_THEME.textSub, fontSize:9, fontWeight:'900'}}>{item.itemType}</Text>
                  </View>
                  <Text style={styles.itemBody}>{item.subTitle}</Text>
                </View>
              ))
            )
          )}
        </View>
      </ScrollView>

      {/* DÜZENLEME MODALI */}
      {editModalVisible && (
        <View style={styles.absoluteModal}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Sinyali Düzenle</Text>
            <TextInput style={styles.modalInput} value={editTitle} onChangeText={setEditTitle} placeholderTextColor={CYBER_THEME.textSub} />
            <TextInput style={[styles.modalInput, {height: 120, textAlignVertical: 'top'}]} value={editContent} onChangeText={setEditContent} multiline placeholderTextColor={CYBER_THEME.textSub} />
            <View style={{flexDirection: 'row', gap: 10, marginTop: 15}}>
              <TouchableOpacity style={[styles.modalBtn, {backgroundColor: CYBER_THEME.cardInner}]} onPress={() => setEditModalVisible(false)}><Text style={{color: '#fff', fontWeight: 'bold'}}>İptal</Text></TouchableOpacity>
              <TouchableOpacity style={[styles.modalBtn, {backgroundColor: CYBER_THEME.warningOrange}]} onPress={saveEdit}><Text style={{color: '#000', fontWeight: 'bold'}}>Kaydet</Text></TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: CYBER_THEME.bg },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: CYBER_THEME.border },
  topBarUsername: { color: CYBER_THEME.textMain, fontSize: 16, fontWeight: '900' },
  profileHeader: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, marginTop: 20 },
  avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#071710', borderWidth: 1, borderColor: CYBER_THEME.spotifyGreen, justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: CYBER_THEME.spotifyGreen, fontSize: 24, fontWeight: '900' },
  statsContainer: { flex: 1, flexDirection: 'row', justifyContent: 'space-around', marginLeft: 20 },
  statBox: { alignItems: 'center' },
  statNumber: { color: CYBER_THEME.textMain, fontSize: 16, fontWeight: '900' },
  statLabel: { color: CYBER_THEME.textSub, fontSize: 11, marginTop: 2 },
  bioContainer: { paddingHorizontal: 20, marginTop: 15, marginBottom: 20 },
  bioName: { color: '#fff', fontSize: 13, fontWeight: '800', marginBottom: 4 },
  bioDesc: { color: CYBER_THEME.textBody, fontSize: 12, lineHeight: 18 },
  
  tabRow: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: CYBER_THEME.border, borderBottomWidth: 1, borderBottomColor: CYBER_THEME.border },
  tabBtn: { flex: 1, flexDirection:'row', alignItems: 'center', justifyContent:'center', paddingVertical: 12, gap: 4 },
  tabBtnActive: { borderBottomWidth: 2, borderBottomColor: CYBER_THEME.spotifyGreen },
  tabText: { color: CYBER_THEME.textSub, fontSize: 11, fontWeight: '800' },
  tabTextActive: { color: '#fff' },
  
  contentArea: { padding: 20 },
  itemCard: { backgroundColor: CYBER_THEME.card, padding: 16, borderRadius: 8, marginBottom: 10, borderWidth: 1, borderColor: CYBER_THEME.border, borderLeftWidth: 3, borderLeftColor: CYBER_THEME.spotifyGreen },
  itemTitle: { color: '#fff', fontSize: 14, fontWeight: '900' },
  itemBody: { color: CYBER_THEME.textBody, fontSize: 12, lineHeight: 18 },
  itemFooter: { color: CYBER_THEME.textSub, fontSize: 10, marginTop: 10, fontWeight: '700' },
  emptyText: { color: CYBER_THEME.textSub, textAlign: 'center', marginTop: 30, fontStyle: 'italic', fontSize: 12 },
  
  cvContainer: { backgroundColor: CYBER_THEME.card, padding: 20, borderRadius: 12, borderWidth: 1, borderColor: CYBER_THEME.warningOrange },
  cvHeader: { color: CYBER_THEME.warningOrange, fontSize: 13, fontWeight: '900', marginBottom: 20, textAlign: 'center' },
  inputLabel: { color: CYBER_THEME.textSub, fontSize: 11, fontWeight: '700', marginBottom: 6 },
  input: { backgroundColor: CYBER_THEME.bg, color: '#fff', padding: 12, borderRadius: 8, marginBottom: 15, borderWidth: 1, borderColor: CYBER_THEME.border, fontSize: 13 },
  saveCvBtn: { backgroundColor: CYBER_THEME.warningOrange, padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  saveCvBtnText: { color: '#000', fontWeight: '900', fontSize: 12 },

  absoluteModal: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.85)', justifyContent: 'center', padding: 20, zIndex: 999 },
  modalContent: { backgroundColor: CYBER_THEME.card, padding: 25, borderRadius: 12, borderWidth: 1, borderColor: CYBER_THEME.warningOrange },
  modalTitle: { color: CYBER_THEME.warningOrange, fontSize: 18, fontWeight: '900', marginBottom: 20 },
  modalInput: { backgroundColor: CYBER_THEME.cardInner, color: '#fff', padding: 15, borderRadius: 8, marginBottom: 15, borderWidth: 1, borderColor: CYBER_THEME.border, fontSize: 13 },
  modalBtn: { flex: 1, padding: 15, alignItems: 'center', borderRadius: 8 }
});