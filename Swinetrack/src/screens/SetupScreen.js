import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useStore } from '../store/useStore';

export default function SetupScreen() {
  const setPigProfile = useStore(state => state.setPigProfile);
  const addExpense = useStore(state => state.addExpense);
  
  const [pigName, setPigName] = useState('');
  const [initialWeight, setInitialWeight] = useState('');
  const [pigletCost, setPigletCost] = useState('');

  const handleStart = () => {
    if (!initialWeight || isNaN(initialWeight)) {
      alert('Please enter a valid initial weight.');
      return;
    }

    const weight = parseFloat(initialWeight);
    
    // Save Profile
    setPigProfile({
      pigName: pigName || 'My Pig',
      initialWeight: weight,
      startDate: new Date().toISOString()
    });

    // Optionally add the initial cost of the piglet
    if (pigletCost && !isNaN(pigletCost)) {
      addExpense({
        date: new Date().toISOString(),
        category: 'Other',
        amount: parseFloat(pigletCost),
        note: 'Initial piglet purchase'
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{flex: 1}}>
        <ScrollView contentContainerStyle={styles.scroll}>
          <View style={styles.header}>
            <Text style={styles.title}>Welcome to SwineTrack</Text>
            <Text style={styles.subtitle}>Let's start your 120-day finisher journey.</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>Pig or Batch Name (Optional)</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Batch 1"
              value={pigName}
              onChangeText={setPigName}
            />

            <Text style={styles.label}>Initial Weight (kg) *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. 60"
              keyboardType="numeric"
              value={initialWeight}
              onChangeText={setInitialWeight}
            />
            <Text style={styles.helpText}>Enter the starting weight. (Typically 60kg for a 120-day finisher program).</Text>

            <Text style={styles.label}>Initial Cost (₱) (Optional)</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. 5000"
              keyboardType="numeric"
              value={pigletCost}
              onChangeText={setPigletCost}
            />
            <Text style={styles.helpText}>Did you buy the piglet? We'll add this to your expenses.</Text>

            <TouchableOpacity style={styles.button} onPress={handleStart}>
              <Text style={styles.buttonText}>Start 120-Day Cycle</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  scroll: { padding: 20, flexGrow: 1, justifyContent: 'center' },
  header: { marginBottom: 30, alignItems: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#2e7d32', marginBottom: 10 },
  subtitle: { fontSize: 16, color: '#666', textAlign: 'center' },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  label: { fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 8, marginTop: 10 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, fontSize: 16, backgroundColor: '#fafafa' },
  helpText: { fontSize: 12, color: '#888', marginTop: 4, marginBottom: 10 },
  button: { backgroundColor: '#2e7d32', padding: 16, borderRadius: 8, alignItems: 'center', marginTop: 20 },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});
