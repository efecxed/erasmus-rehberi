import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

const CYBER_THEME = {
  bg: '#04070d',            
  border: '#1a2336',        
  spotifyGreen: '#1db954',  
  textSub: '#526484',       
};

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false, 
        tabBarStyle: {
          backgroundColor: CYBER_THEME.bg,
          borderTopWidth: 1,
          borderTopColor: CYBER_THEME.border,
          height: 65,
          paddingBottom: 10,
          paddingTop: 10,
          elevation: 0, 
          shadowOpacity: 0, 
        },
        tabBarActiveTintColor: CYBER_THEME.spotifyGreen,
        tabBarInactiveTintColor: CYBER_THEME.textSub,
        tabBarLabelStyle: {
          fontFamily: 'System',
          fontSize: 9,
          fontWeight: '900',
          letterSpacing: 0.5,
          marginTop: 4,
        }
      }}
    >
      <Tabs.Screen 
        name="index" 
        options={{ title: 'GÜNDEM', tabBarIcon: ({ color, size }) => <Ionicons name="home-outline" size={size} color={color} /> }} 
      />
      
      <Tabs.Screen 
        name="explore" 
        options={{ title: 'REHBER', tabBarIcon: ({ color, size }) => <Ionicons name="compass-outline" size={size} color={color} /> }} 
      />
      
      {/* 🚀 LOG EKLEME SAYFASI MERKEZDE */}
      <Tabs.Screen 
        name="create" 
        options={{ title: 'SİNYAL (+)', tabBarIcon: ({ color, size }) => <Ionicons name="add-circle-outline" size={size} color={color} /> }} 
      />

      <Tabs.Screen 
        name="tools" 
        options={{ title: 'ARAÇLAR', tabBarIcon: ({ color, size }) => <Ionicons name="hardware-chip-outline" size={size} color={color} /> }} 
      />
      
      <Tabs.Screen 
        name="profile" 
        options={{ title: 'PROFİL', tabBarIcon: ({ color, size }) => <Ionicons name="person-outline" size={size} color={color} /> }} 
      />

      {/* 🚀 LOGIN EKRANI GİZLENDİ */}
      <Tabs.Screen name="login" options={{ href: null, tabBarStyle: { display: 'none' } }} />
    </Tabs>
  );
}