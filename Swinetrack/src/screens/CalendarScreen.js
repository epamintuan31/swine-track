import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useStore } from '../store/useStore';
import { CheckCircle, Lock, AlertCircle } from 'lucide-react-native';

export default function CalendarScreen() {
  const navigation = useNavigation();
  const currentDay = useStore(state => state.getCurrentDay());
  const dayLogs = useStore(state => state.day_logs);
  
  // Generate 120 days array
  const days = Array.from({ length: 120 }, (_, i) => i + 1);

  const renderDayCard = ({ item: day }) => {
    const isCurrent = day === currentDay;
    const isFuture = day > currentDay;
    const isPast = day < currentDay;
    
    const log = dayLogs[day] || {};
    const isCompleted = log.completed;

    let statusText = 'Pending';
    let statusColor = '#666';
    let Icon = AlertCircle;

    if (isCompleted) {
      statusText = 'Completed';
      statusColor = '#2e7d32';
      Icon = CheckCircle;
    } else if (isCurrent) {
      statusText = 'Today';
      statusColor = '#1976d2';
      Icon = AlertCircle;
    } else if (isFuture) {
      statusText = 'Locked';
      statusColor = '#aaa';
      Icon = Lock;
    } else if (isPast && !isCompleted) {
      statusText = 'Missed';
      statusColor = '#d32f2f';
      Icon = AlertCircle;
    }

    return (
      <TouchableOpacity 
        style={[
          styles.dayCard, 
          isCurrent && styles.currentDayCard,
          isFuture && styles.futureDayCard
        ]}
        disabled={isFuture}
        onPress={() => navigation.navigate('DailyActivity', { day, isCurrentDay: isCurrent })}
      >
        <View style={styles.dayHeader}>
          <Text style={[styles.dayNumber, isFuture && { color: '#aaa' }]}>Day {day}</Text>
          <Icon color={statusColor} size={20} />
        </View>
        
        {day % 7 === 0 && (
          <View style={styles.weighInBadge}>
            <Text style={styles.weighInText}>Weigh-in Day</Text>
          </View>
        )}
        
        <Text style={[styles.statusText, { color: statusColor }]}>{statusText}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerInfo}>
        <Text style={styles.subtitle}>Cycle Progress</Text>
        <Text style={styles.progressText}>{currentDay} / 120 Days</Text>
      </View>

      <FlatList
        data={days}
        keyExtractor={(item) => item.toString()}
        renderItem={renderDayCard}
        numColumns={3}
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  headerInfo: { padding: 20, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#eee', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  subtitle: { fontSize: 16, color: '#666' },
  progressText: { fontSize: 18, fontWeight: 'bold', color: '#2e7d32' },
  grid: { padding: 10 },
  dayCard: { flex: 1, margin: 8, backgroundColor: '#fff', borderRadius: 12, padding: 12, minHeight: 100, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2, justifyContent: 'space-between' },
  currentDayCard: { borderColor: '#1976d2', borderWidth: 2 },
  futureDayCard: { backgroundColor: '#f9f9f9', opacity: 0.7 },
  dayHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  dayNumber: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  statusText: { fontSize: 12, fontWeight: '600', marginTop: 8 },
  weighInBadge: { backgroundColor: '#fff3e0', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, alignSelf: 'flex-start', marginTop: 4 },
  weighInText: { fontSize: 10, color: '#e65100', fontWeight: 'bold' }
});
