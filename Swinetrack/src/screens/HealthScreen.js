import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { BookOpen, ShieldCheck, HeartPulse } from 'lucide-react-native';

export default function HealthScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        
        <View style={styles.headerRow}>
          <ShieldCheck color="#2e7d32" size={32} />
          <Text style={styles.title}>Health & Welfare</Text>
        </View>
        <Text style={styles.subtitle}>Reference guide for proper swine care.</Text>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <HeartPulse color="#d32f2f" size={20} />
            <Text style={styles.cardTitle}>WOAH Five Domains of Welfare</Text>
          </View>
          <Text style={styles.content}>
            Use this simple checklist as a weekly self-assessment for your pig's wellbeing:
          </Text>
          <View style={styles.listItem}>
            <Text style={styles.bullet}>1. Nutrition:</Text>
            <Text style={styles.listText}>Appropriate consumption of nutritious food and accessible clean water.</Text>
          </View>
          <View style={styles.listItem}>
            <Text style={styles.bullet}>2. Environment:</Text>
            <Text style={styles.listText}>Benign conditions (temperature, clean pen, adequate space, lack of smell).</Text>
          </View>
          <View style={styles.listItem}>
            <Text style={styles.bullet}>3. Health:</Text>
            <Text style={styles.listText}>Absence of injury or disease, and appropriate fitness level.</Text>
          </View>
          <View style={styles.listItem}>
            <Text style={styles.bullet}>4. Behavior:</Text>
            <Text style={styles.listText}>Expression of rewarding behaviors naturally (e.g., rooting, moving freely).</Text>
          </View>
          <View style={styles.listItem}>
            <Text style={styles.bullet}>5. Mental State:</Text>
            <Text style={styles.listText}>Experience of positive states; absence of fear, distress, or prolonged pain.</Text>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <BookOpen color="#1976d2" size={20} />
            <Text style={styles.cardTitle}>PNS/BAFS 267:2022 Quick Guide</Text>
          </View>
          <Text style={styles.content}>
            Summary of the Philippine Good Animal Husbandry Practices (GAHP):
          </Text>
          <View style={styles.listItem}>
            <Text style={styles.bullet}>• Basic Care:</Text>
            <Text style={styles.listText}>Pens must be cleaned daily to prevent ammonia buildup and disease.</Text>
          </View>
          <View style={styles.listItem}>
            <Text style={styles.bullet}>• Water:</Text>
            <Text style={styles.listText}>Clean, potable drinking water must be available ad libitum (at all times).</Text>
          </View>
          <View style={styles.listItem}>
            <Text style={styles.bullet}>• Flooring:</Text>
            <Text style={styles.listText}>Must not be slippery to avoid leg injuries, properly sloped for drainage.</Text>
          </View>
          <View style={styles.listItem}>
            <Text style={styles.bullet}>• Isolation:</Text>
            <Text style={styles.listText}>Sick animals must immediately be isolated from healthy ones.</Text>
          </View>
          <View style={styles.listItem}>
            <Text style={styles.bullet}>• Ventilation:</Text>
            <Text style={styles.listText}>Adequate airflow must be provided, preventing heat stress common in PH climates.</Text>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9' },
  scroll: { padding: 16 },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#2e7d32', marginLeft: 10 },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 20 },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 16, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 3 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12, borderBottomWidth: 1, borderBottomColor: '#eee', paddingBottom: 8 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginLeft: 8 },
  content: { fontSize: 14, color: '#555', marginBottom: 12, lineHeight: 20 },
  listItem: { flexDirection: 'row', marginBottom: 8, alignItems: 'flex-start' },
  bullet: { fontWeight: 'bold', color: '#333', width: 100, fontSize: 14 },
  listText: { flex: 1, fontSize: 14, color: '#555', lineHeight: 20 }
});
