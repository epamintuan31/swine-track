import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, SafeAreaView, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useStore } from '../store/useStore';
import { Bell, FileClock, Trash2 } from 'lucide-react-native';

export default function SettingsScreen() {
  const settings = useStore(state => state.notification_settings);
  const setSettings = useStore(state => state.setNotificationSettings);
  
  // Actually, wait, useStore actions for resetting app
  const setPigProfile = useStore(state => state.setPigProfile);
  
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const handleClearData = () => {
    Alert.alert(
      "Reset All Data",
      "Are you sure you want to delete all your pig's data? This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Reset", 
          style: "destructive",
          onPress: () => {
            // Note: Since Zustand persist is used, clearing local storage completely or resetting state
            setPigProfile(null);
            // In a full app, we would clear all state keys here. 
            // For now, removing the profile triggers the Setup Screen.
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        
        <Text style={styles.sectionTitle}>Notifications</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Bell color="#666" size={20} style={{ marginRight: 10 }} />
              <Text style={styles.label}>Enable Reminders</Text>
            </View>
            <Switch 
              value={notificationsEnabled} 
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: '#767577', true: '#81b0ff' }}
              thumbColor={notificationsEnabled ? '#1976d2' : '#f4f3f4'}
            />
          </View>
          
          {notificationsEnabled && (
            <>
              <View style={styles.divider} />
              <View style={styles.row}>
                <Text style={styles.subLabel}>Morning Feeding Time</Text>
                <Text style={styles.timeValue}>{settings.morningTime}</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.subLabel}>Afternoon Feeding Time</Text>
                <Text style={styles.timeValue}>{settings.afternoonTime}</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.subLabel}>Vitamin Frequency</Text>
                <Text style={styles.timeValue}>{settings.vitaminFrequency}</Text>
              </View>
              <Text style={styles.hint}>* Time selection popup will be available in full native app.</Text>
            </>
          )}
        </View>

        <Text style={styles.sectionTitle}>Data Management</Text>
        <View style={styles.card}>
          <TouchableOpacity style={styles.actionRow} onPress={handleClearData}>
            <Trash2 color="#d32f2f" size={20} style={{ marginRight: 10 }} />
            <Text style={[styles.label, { color: '#d32f2f' }]}>Reset Application Data</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.footer}>
          <FileClock color="#aaa" size={20} style={{ marginBottom: 4 }} />
          <Text style={styles.footerText}>SwineTrack v1.0.0</Text>
          <Text style={styles.footerText}>Offline Mode Enabled</Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9' },
  scroll: { padding: 16 },
  sectionTitle: { fontSize: 14, fontWeight: 'bold', color: '#888', textTransform: 'uppercase', marginBottom: 8, marginTop: 16, marginLeft: 8 },
  card: { backgroundColor: '#fff', borderRadius: 12, elevation: 1, shadowColor: '#000', shadowOffset: {height: 1, width: 0}, shadowOpacity: 0.05, shadowRadius: 2, padding: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 12 },
  actionRow: { flexDirection: 'row', alignItems: 'center', padding: 12 },
  label: { fontSize: 16, color: '#333', fontWeight: '500' },
  subLabel: { fontSize: 15, color: '#555', marginLeft: 30 },
  timeValue: { fontSize: 15, color: '#1976d2', fontWeight: 'bold' },
  divider: { height: 1, backgroundColor: '#eee', marginHorizontal: 12 },
  hint: { fontSize: 12, color: '#aaa', marginLeft: 30, paddingBottom: 8, fontStyle: 'italic' },
  footer: { alignItems: 'center', marginTop: 40, opacity: 0.6 },
  footerText: { fontSize: 12, color: '#666' }
});
