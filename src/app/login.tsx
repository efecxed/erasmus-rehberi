import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react';
import { ActivityIndicator, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { auth } from '../firebaseConfig'; // Gerçek Firebase Auth bağlantısı

const CYBER_THEME = {
  bg: '#04070d',
  card: '#101520',
  textMain: '#ffffff',
  textSub: '#526484',
  textBody: '#a3b1cc',
  spotifyGreen: '#1db954',
  neonBlue: '#00f2fe',
  accentRed: '#ff3b30',
  border: '#1a2336'
};

export default function Login() {
  const router = useRouter();
  
  // Sistem Durum (State) Yönetimi
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoginMode, setIsLoginMode] = useState(true); // Giriş mi, Kayıt mı?
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // 🛡️ GERÇEK FIREBASE AUTHENTICATION MOTORU
  const handleAuth = async () => {
    if (!email || !password) {
      setErrorMsg("Lütfen e-posta ve şifre protokollerini doldurun.");
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      if (isLoginMode) {
        // Mevcut kullanıcı girişi
        await signInWithEmailAndPassword(auth, email, password);
        router.replace('/'); // Başarılıysa Gündem (Ana sayfa) sekmesine uçur
      } else {
        // Yeni siber kullanıcı kaydı
        await createUserWithEmailAndPassword(auth, email, password);
        router.replace('/'); // Kayıt başarılıysa direkt içeri al
      }
    } catch (error: any) {
      console.error("Auth Error:", error);
      // Firebase'den dönen hataları Türkçe ve siber temaya uygun hale getir
      if (error.code === 'auth/invalid-email') setErrorMsg("Geçersiz bir e-posta formatı tespit edildi.");
      else if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') setErrorMsg("Güvenlik ihlali: Hatalı e-posta veya şifre.");
      else if (error.code === 'auth/email-already-in-use') setErrorMsg("Bu e-posta zaten siber ağa kayıtlı.");
      else if (error.code === 'auth/weak-password') setErrorMsg("Şifre şifreleme için çok zayıf (En az 6 karakter).");
      else setErrorMsg("Sistem bağlantısı kurulamadı: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.loginWrapper}>
        
        <View style={styles.logoIconContainer}>
          <Ionicons name={isLoginMode ? "planet-outline" : "finger-print-outline"} size={32} color={CYBER_THEME.spotifyGreen} />
        </View>

        <Text style={styles.title}>{isLoginMode ? "SİSTEM TERMİNALİ" : "SİBER AĞA KATIL"}</Text>
        <Text style={styles.subtitle}>
          {isLoginMode ? "Geleceğin Erasmus ve Kariyer kapılarını arala." : "Karanlık veri havuzuna ve öğrenci loglarına erişim sağla."}
        </Text>

        {errorMsg ? (
          <View style={styles.errorBox}>
            <Ionicons name="warning-outline" size={16} color={CYBER_THEME.accentRed} />
            <Text style={styles.errorText}>{errorMsg}</Text>
          </View>
        ) : null}

        <Text style={styles.label}>E-POSTA ADRESİ</Text>
        <TextInput 
          style={styles.input} 
          placeholder="muhendis@edu.tr" 
          placeholderTextColor="#2e394d"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <Text style={styles.label}>ŞİFRE SİNYALİ</Text>
        <TextInput 
          style={styles.input} 
          placeholder="••••••••" 
          placeholderTextColor="#2e394d"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity 
          style={[styles.loginBtn, !isLoginMode && {backgroundColor: CYBER_THEME.neonBlue, shadowColor: CYBER_THEME.neonBlue}]} 
          onPress={handleAuth}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#000" />
          ) : (
            <>
              <Text style={styles.loginBtnText}>{isLoginMode ? "SİSTEME GİRİŞ YAP" : "YENİ KİMLİK OLUŞTUR"}</Text>
              <Ionicons name={isLoginMode ? "arrow-forward" : "add-outline"} size={16} color="#000" />
            </>
          )}
        </TouchableOpacity>

        <TouchableOpacity style={styles.switchModeBtn} onPress={() => { setIsLoginMode(!isLoginMode); setErrorMsg(''); }}>
          <Text style={styles.switchModeText}>
            {isLoginMode ? "Terminal yetkin yok mu? Yeni ağa kayıt ol." : "Zaten siber ağda mısın? Giriş yap."}
          </Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: CYBER_THEME.bg, justifyContent: 'center', alignItems: 'center' },
  loginWrapper: { width: '90%', maxWidth: 400, backgroundColor: CYBER_THEME.card, padding: 40, borderRadius: 12, borderWidth: 1, borderColor: CYBER_THEME.border, alignItems: 'center' },
  logoIconContainer: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#071710', justifyContent: 'center', alignItems: 'center', marginBottom: 20, borderWidth: 1, borderColor: '#0f3d21' },
  title: { color: CYBER_THEME.textMain, fontSize: 20, fontWeight: '900', letterSpacing: 1, fontFamily: 'System' },
  subtitle: { color: CYBER_THEME.textBody, fontSize: 13, marginTop: 6, marginBottom: 25, textAlign: 'center', fontFamily: 'System', lineHeight: 18 },
  errorBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1a0d0f', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#4a1518', width: '100%', marginBottom: 20, gap: 8 },
  errorText: { color: '#fca5a5', fontSize: 11, fontWeight: '700', flex: 1, fontFamily: 'System' },
  label: { alignSelf: 'flex-start', color: CYBER_THEME.textSub, fontSize: 10, fontWeight: '900', letterSpacing: 1.5, marginBottom: 8, fontFamily: 'System' },
  input: { width: '100%', backgroundColor: '#070b12', color: '#fff', padding: 15, borderRadius: 8, borderWidth: 1, borderColor: CYBER_THEME.border, marginBottom: 20, fontSize: 13, fontFamily: 'System' },
  loginBtn: { width: '100%', flexDirection: 'row', backgroundColor: CYBER_THEME.spotifyGreen, padding: 15, borderRadius: 8, justifyContent: 'center', alignItems: 'center', gap: 8, marginTop: 5, shadowColor: CYBER_THEME.spotifyGreen, shadowOffset: {width: 0, height: 4}, shadowOpacity: 0.2, shadowRadius: 8 },
  loginBtnText: { color: '#000', fontWeight: '900', fontSize: 13, letterSpacing: 1, fontFamily: 'System' },
  switchModeBtn: { marginTop: 25, padding: 10 },
  switchModeText: { color: CYBER_THEME.textSub, fontSize: 11, fontWeight: '800', fontFamily: 'System', letterSpacing: 0.5, textDecorationLine: 'underline' }
});