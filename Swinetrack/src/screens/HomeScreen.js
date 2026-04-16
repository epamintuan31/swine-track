import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useStore } from '../store/useStore';
import { LineChart } from 'react-native-chart-kit';
import { Lightbulb, Scale, CalendarCheck, TrendingUp } from 'lucide-react-native';

const screenWidth = Dimensions.get('window').width;

const motivationalTips = [
  "Consistent feeding times improve digestion and growth.",
  "Check water availability daily; pigs need 5-10 liters per day.",
  "A clean pen reduces the risk of disease and stress.",
  "Monitor pig manure — changes in consistency can signal illness.",
  "Observe your pig's eating behavior. Reduced appetite is an early warning sign."
];

export default function HomeScreen() {
  const navigation = useNavigation();
  const profile = useStore(state => state.pig_profile);
  const currentDay = useStore(state => state.getCurrentDay());
  const weighIns = useStore(state => state.weigh_ins);
  
  const dayLog = useStore(state => state.day_logs[currentDay]) || {};
  let tasksCompleted = 0;
  if (dayLog.feeding) tasksCompleted++;
  if (dayLog.cleaning) tasksCompleted++;
  if (dayLog.health?.behavior && dayLog.health?.appetite && dayLog.health?.waste) tasksCompleted++;

  const latestADG = weighIns.length > 0 ? weighIns[weighIns.length - 1].adg : 0;
  
  let adgColor = '#666';
  let adgStatus = 'Not enough data';
  if (weighIns.length > 0) {
    if (latestADG >= 0.6 && latestADG <= 0.7) { adgColor = '#2e7d32'; adgStatus = 'Within Target'; }
    else if (latestADG < 0.6) { adgColor = '#d32f2f'; adgStatus = 'Below Target'; }
    else { adgColor = '#1976d2'; adgStatus = 'Above Target'; }
  }

  const tipOfTheDay = motivationalTips[currentDay % motivationalTips.length];

  // Prepare chart data
  const chartLabels = ['Start', ...weighIns.map(w => `D${w.day}`)];
  const chartData = [profile.initialWeight, ...weighIns.map(w => w.weight)];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={styles.greeting}>Hello,</Text>
          <Text style={styles.pigName}>{profile.pigName}</Text>
        </View>

        {/* Tip of the day */}
        <View style={styles.tipCard}>
          <Lightbulb color="#f57f17" size={24} style={{ marginRight: 12 }} />
          <View style={{ flex: 1 }}>
            <Text style={styles.tipTitle}>Tip of the Day</Text>
            <Text style={styles.tipText}>{tipOfTheDay}</Text>
          </View>
        </View>

        {/* Quick Stats Grid */}
        <View style={styles.statsGrid}>
          <TouchableOpacity 
            style={[styles.statCard, { backgroundColor: '#e8f5e9' }]}
            onPress={() => navigation.navigate('Calendar')}
          >
            <CalendarCheck color="#2e7d32" size={28} />
            <Text style={styles.statLabel}>Current Day</Text>
            <Text style={styles.statValue}>Day {currentDay}</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.statCard, { backgroundColor: '#e3f2fd' }]}
            onPress={() => navigation.navigate('Calendar')} // Ideally a weigh-in modal
          >
            <Scale color="#1976d2" size={28} />
            <Text style={styles.statLabel}>Current Weight</Text>
            <Text style={styles.statValue}>{profile.currentWeight} kg</Text>
          </TouchableOpacity>
        </View>

        {/* Daily Task Progress */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Today's Progress</Text>
          </View>
          <TouchableOpacity 
            style={styles.progressCard}
            onPress={() => navigation.navigate('DailyActivity', { day: currentDay, isCurrentDay: true })}
          >
            <View style={styles.progressBarBg}>
              <View style={[styles.progressBarFill, { width: `${(tasksCompleted / 3) * 100}%` }]} />
            </View>
            <Text style={styles.progressText}>{tasksCompleted}/3 tasks completed</Text>
            {tasksCompleted < 3 ? (
              <Text style={styles.actionText}>Tap to complete today's checklist →</Text>
            ) : (
              <Text style={[styles.actionText, { color: '#2e7d32' }]}>All done for today! 🎉</Text>
            )}
          </TouchableOpacity>
        </View>

        {/* ADG & Growth */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Growth Tracking (ADG)</Text>
            <TrendingUp color="#666" size={20} />
          </View>
          <View style={styles.growthCard}>
            <View style={styles.adgHeader}>
              <Text style={styles.adgValue}>{latestADG.toFixed(2)} kg/day</Text>
              <View style={[styles.adgBadge, { backgroundColor: `${adgColor}20` }]}>
                <Text style={[styles.adgBadgeText, { color: adgColor }]}>{adgStatus}</Text>
              </View>
            </View>
            <Text style={styles.adgSubtitle}>Target: 0.60 - 0.70 kg/day</Text>
            
            {chartData.length > 0 && (
              <LineChart
                data={{
                  labels: chartLabels.slice(-6), // Show last 6 weigh-ins to avoid clutter
                  datasets: [{ data: chartData.slice(-6) }]
                }}
                width={screenWidth - 80}
                height={180}
                chartConfig={{
                  backgroundColor: '#fff',
                  backgroundGradientFrom: '#fff',
                  backgroundGradientTo: '#fff',
                  decimalPlaces: 1,
                  color: (opacity = 1) => `rgba(46, 125, 50, ${opacity})`,
                  labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                  style: { borderRadius: 16 },
                  propsForDots: { r: '4', strokeWidth: '2', stroke: '#2e7d32' }
                }}
                bezier
                style={{ marginVertical: 10, borderRadius: 16 }}
              />
            )}
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9' },
  scroll: { padding: 20 },
  header: { marginBottom: 20 },
  greeting: { fontSize: 16, color: '#666' },
  pigName: { fontSize: 28, fontWeight: 'bold', color: '#333' },
  tipCard: { flexDirection: 'row', backgroundColor: '#fff3e0', padding: 16, borderRadius: 12, marginBottom: 20, alignItems: 'center' },
  tipTitle: { fontWeight: 'bold', color: '#e65100', marginBottom: 4 },
  tipText: { color: '#ef6c00', fontSize: 13, lineHeight: 18 },
  statsGrid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  statCard: { width: '48%', padding: 16, borderRadius: 12, alignItems: 'center' },
  statLabel: { fontSize: 14, color: '#666', marginTop: 8, marginBottom: 4 },
  statValue: { fontSize: 20, fontWeight: 'bold', color: '#333' },
  section: { marginBottom: 24 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  progressCard: { backgroundColor: '#fff', padding: 20, borderRadius: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 3, elevation: 2 },
  progressBarBg: { height: 10, backgroundColor: '#eee', borderRadius: 5, overflow: 'hidden', marginBottom: 12 },
  progressBarFill: { height: '100%', backgroundColor: '#2e7d32' },
  progressText: { fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 6 },
  actionText: { fontSize: 14, color: '#1976d2', fontWeight: '500' },
  growthCard: { backgroundColor: '#fff', padding: 20, borderRadius: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 3, elevation: 2 },
  adgHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  adgValue: { fontSize: 24, fontWeight: 'bold', color: '#333' },
  adgBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  adgBadgeText: { fontSize: 12, fontWeight: 'bold' },
  adgSubtitle: { fontSize: 13, color: '#888', marginBottom: 16 }
});
