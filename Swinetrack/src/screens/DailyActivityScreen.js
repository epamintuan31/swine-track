import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Switch } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useStore } from '../store/useStore';
import { CheckCircle, AlertTriangle, Info } from 'lucide-react-native';

export default function DailyActivityScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { day, isCurrentDay } = route.params;

  const dayLog = useStore(state => state.day_logs[day]) || { 
    feeding: false, cleaning: false, 
    health: { behavior: null, appetite: null, waste: null }, completed: false 
  };
  
  const updateDayLog = useStore(state => state.updateDayLog);
  const feedAllowance = useStore(state => state.getFeedAllowanceForToday());
  const isCompleted = dayLog.completed;
  
  // Local state for health forms if not yet submitted
  const [behavior, setBehavior] = useState(dayLog.health?.behavior);
  const [appetite, setAppetite] = useState(dayLog.health?.appetite);
  const [waste, setWaste] = useState(dayLog.health?.waste);

  const isLocked = isCompleted || !isCurrentDay;

  const handleToggleTask = (taskName) => {
    if (isLocked) return;
    updateDayLog(day, { [taskName]: !dayLog[taskName] });
  };

  const handleSaveHealth = () => {
    if (isLocked) return;
    if (behavior && appetite && waste) {
      updateDayLog(day, { health: { behavior, appetite, waste } });
    } else {
      alert('Please complete all health observations.');
    }
  };

  const OptionButton = ({ label, value, selectedValue, onSelect, isNormal }) => (
    <TouchableOpacity 
      style={[
        styles.optionBtn, 
        selectedValue === value && (isNormal ? styles.optionSelectedNormal : styles.optionSelectedAbnormal),
        isLocked && styles.optionLocked
      ]}
      onPress={() => !isLocked && onSelect(value)}
      disabled={isLocked}
    >
      <Text style={[
        styles.optionText, 
        selectedValue === value && styles.optionTextSelected
      ]}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        
        {isCompleted && (
          <View style={styles.completedBanner}>
            <CheckCircle color="#fff" size={24} style={{ marginRight: 10 }} />
            <Text style={styles.completedText}>Tasks for Day {day} are completed.</Text>
          </View>
        )}

        {/* 1. Feeding */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>1. Feeding</Text>
            <Switch 
              value={dayLog.feeding} 
              onValueChange={() => handleToggleTask('feeding')} 
              disabled={isLocked}
              trackColor={{ false: '#767577', true: '#81b0ff' }}
              thumbColor={dayLog.feeding ? '#1976d2' : '#f4f3f4'}
            />
          </View>
          <Text style={styles.infoText}>Guide based on current weight:</Text>
          <View style={styles.feedingBox}>
            <Text style={styles.feedingTime}>Morning (50%)</Text>
            <Text style={styles.feedingAmount}>{feedAllowance.perMeal.toFixed(2)} kg</Text>
          </View>
          <View style={styles.feedingBox}>
            <Text style={styles.feedingTime}>Afternoon (50%)</Text>
            <Text style={styles.feedingAmount}>{feedAllowance.perMeal.toFixed(2)} kg</Text>
          </View>
          <Text style={styles.subtext}>Total daily requirement: {feedAllowance.total.toFixed(2)} kg</Text>
        </View>

        {/* 2. Pen Cleaning */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>2. Pen Cleaning</Text>
            <Switch 
              value={dayLog.cleaning} 
              onValueChange={() => handleToggleTask('cleaning')} 
              disabled={isLocked}
            />
          </View>
          <Text style={styles.infoText}>Remove waste, scrub floors, and ensure fresh water is available.</Text>
        </View>

        {/* 3. Health Observation */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>3. Health Observation</Text>
            {dayLog.health?.behavior && <CheckCircle color="#2e7d32" size={24} />}
          </View>

          <Text style={styles.label}>Behavior</Text>
          <View style={styles.optionsRow}>
            <OptionButton label="Active & Alert" value="Normal" selectedValue={behavior} onSelect={setBehavior} isNormal={true} />
            <OptionButton label="Lethargic/Isolated" value="Abnormal" selectedValue={behavior} onSelect={setBehavior} isNormal={false} />
          </View>
          {behavior === 'Abnormal' && (
            <View style={styles.alertBox}>
              <AlertTriangle color="#e65100" size={16} /><Text style={styles.alertText}>Tip: Check for fever. Isolate if needed. Consult a vet if condition persists > 24h.</Text>
            </View>
          )}

          <Text style={styles.label}>Appetite</Text>
          <View style={styles.optionsRow}>
            <OptionButton label="Eating Normally" value="Normal" selectedValue={appetite} onSelect={setAppetite} isNormal={true} />
            <OptionButton label="Reduced/Not Eating" value="Abnormal" selectedValue={appetite} onSelect={setAppetite} isNormal={false} />
          </View>
          {appetite === 'Abnormal' && (
            <View style={styles.alertBox}>
              <AlertTriangle color="#e65100" size={16} /><Text style={styles.alertText}>Tip: Reduce feed by 20%. Check water. Monitor for respiratory illness.</Text>
            </View>
          )}

          <Text style={styles.label}>Waste Condition</Text>
          <View style={styles.optionsRow}>
            <OptionButton label="Normal (firm/brown)" value="Normal" selectedValue={waste} onSelect={setWaste} isNormal={true} />
            <OptionButton label="Loose/Watery" value="Abnormal" selectedValue={waste} onSelect={setWaste} isNormal={false} />
          </View>
          {waste === 'Abnormal' && (
            <View style={styles.alertBox}>
              <AlertTriangle color="#e65100" size={16} /><Text style={styles.alertText}>Tip: May indicate diarrhea/infection. Ensure clean water. Consult vet.</Text>
            </View>
          )}

          {!dayLog.health?.behavior && !isLocked && (
            <TouchableOpacity style={styles.saveBtn} onPress={handleSaveHealth}>
              <Text style={styles.saveBtnText}>Save Observations</Text>
            </TouchableOpacity>
          )}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9' },
  scroll: { padding: 16 },
  completedBanner: { flexDirection: 'row', backgroundColor: '#2e7d32', padding: 16, borderRadius: 8, marginBottom: 16, alignItems: 'center' },
  completedText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 16, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 3 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  infoText: { fontSize: 14, color: '#666', marginBottom: 10 },
  feedingBox: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#f5f5f5', padding: 12, borderRadius: 8, marginBottom: 8 },
  feedingTime: { fontSize: 16, fontWeight: '600', color: '#333' },
  feedingAmount: { fontSize: 16, fontWeight: 'bold', color: '#1976d2' },
  subtext: { fontSize: 12, color: '#888', textAlign: 'right', marginTop: 4 },
  
  label: { fontSize: 16, fontWeight: '600', marginTop: 16, marginBottom: 8, color: '#444' },
  optionsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  optionBtn: { flex: 1, padding: 12, borderWidth: 1, borderColor: '#ddd', borderRadius: 8, marginHorizontal: 4, alignItems: 'center' },
  optionSelectedNormal: { backgroundColor: '#e8f5e9', borderColor: '#2e7d32' },
  optionSelectedAbnormal: { backgroundColor: '#ffebee', borderColor: '#d32f2f' },
  optionLocked: { opacity: 0.8 },
  optionText: { fontSize: 14, color: '#555', textAlign: 'center' },
  optionTextSelected: { fontWeight: 'bold', color: '#333' },
  
  alertBox: { flexDirection: 'row', backgroundColor: '#fff3e0', padding: 10, borderRadius: 8, marginTop: 8, alignItems: 'flex-start' },
  alertText: { color: '#e65100', fontSize: 13, flex: 1, marginLeft: 8 },
  
  saveBtn: { backgroundColor: '#2e7d32', padding: 14, borderRadius: 8, alignItems: 'center', marginTop: 24 },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});
