import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { auth, db } from '../firebaseConfig';

const CYBER_THEME = { bg: '#04070d', card: '#101520', spotifyGreen: '#1db954', textSub: '#526484', accentRed: '#ff3b30', border: '#1a2336' };

export default function Create() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handlePost = async () => {
    if (!title.trim() || !content.trim()) {
      if (Platform.OS === 'web') alert("Başlık ve içerik boş bırakılamaz!");
      else Alert.alert("Eksik Veri", "Lütfen başlık ve istihbarat detaylarını doldurun.");
      return;
    }

    if (!auth.currentUser) {
      if (Platform.OS === 'web') alert("Bağlantı koptu. Lütfen tekrar giriş yapın.");
      else Alert.alert("Erişim Reddedildi", "Ağa veri işlemek için oturum açmalısınız.");
      return;
    }

    setLoading(true);

    try {
      await addDoc(collection(db, 'cyber_logs'), {
        title: title.trim(),
        content: content.trim(),
        authorEmail: auth.currentUser.email,
        createdAt: serverTimestamp(),
        likes: 0
      });
      
      // 🚀 HATA BURADAYDI, DÜZELTİLDİ: '/index' yerine '/' kullanıyoruz.
      router.replace('/');
      
    } catch (error: any) {
      console.error("Firebase Hatası:", error);
      if (Platform.OS === 'web') alert(`Sinyal gönderilemedi: ${error.message}`);
      else Alert.alert("Sistem Hatası", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={{flexDirection: 'row', alignItems: 'center', marginBottom: 20, gap: 10}}>
        <Ionicons name="radio-outline" size={28} color={CYBER_THEME.spotifyGreen} />
        <Text style={styles.header}>YENİ SİNYAL OLUŞTUR</Text>
      </View>
      
      <Text style={styles.label}>İstihbarat Başlığı</Text>
      <TextInput 
        style={styles.input} 
        placeholder="Örn: İtalya Vize Randevusu Nasıl Alınır?" 
        placeholderTextColor={CYBER_THEME.textSub} 
        value={title} 
        onChangeText={setTitle} 
      />
      
      <Text style={styles.label}>Saha Deneyimleri & Detaylar</Text>
      <TextInput 
        style={[styles.input, {height: 180, textAlignVertical: 'top'}]} 
        placeholder="Sahada edindiğin bilgileri, mülakat sorularını veya bürokrasi taktiklerini buraya yaz..." 
        placeholderTextColor={CYBER_THEME.textSub} 
        value={content} 
        onChangeText={setContent} 
        multiline 
      />
      
      <TouchableOpacity style={styles.button} onPress={handlePost} disabled={loading}>
        {loading ? <ActivityIndicator color="#000" /> : (
          <View style={{flexDirection: 'row', alignItems: 'center', gap: 8}}>
            <Text style={styles.buttonText}>AĞA İŞLE</Text>
            <Ionicons name="send" size={16} color="#000" />
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: CYBER_THEME.bg, padding: 25, justifyContent: 'center' },
  header: { color: CYBER_THEME.spotifyGreen, fontSize: 20, fontWeight: '900', letterSpacing: 1 },
  label: { color: CYBER_THEME.textSub, fontSize: 12, fontWeight: '700', marginBottom: 8, marginLeft: 4 },
  input: { backgroundColor: CYBER_THEME.card, color: '#fff', padding: 15, borderRadius: 10, marginBottom: 20, borderWidth: 1, borderColor: CYBER_THEME.border, fontSize: 13 },
  button: { backgroundColor: CYBER_THEME.spotifyGreen, padding: 15, borderRadius: 10, alignItems: 'center', justifyContent: 'center', flexDirection: 'row' },
  buttonText: { color: '#000', fontWeight: '900', fontSize: 14, letterSpacing: 1 }
});