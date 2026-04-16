import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useStore } from '../store/useStore';
import { PlusCircle, TrendingUp } from 'lucide-react-native';

export default function ExpensesScreen() {
  const navigation = useNavigation();
  const expenses = useStore(state => state.expenses);
  const profile = useStore(state => state.pig_profile);
  
  const [marketPrice, setMarketPrice] = useState('200'); // Default PHP200/kg

  const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);
  const currentWeight = profile?.currentWeight || 0;
  
  const mktPriceNum = parseFloat(marketPrice) || 0;
  const grossRevenue = currentWeight * mktPriceNum;
  const netProfit = grossRevenue - totalExpenses;
  const roiPercent = totalExpenses > 0 ? (netProfit / totalExpenses) * 100 : 0;

  const renderExpenseItem = ({ item }) => {
    const dateStr = new Date(item.date).toLocaleDateString();
    return (
      <View style={styles.expenseItem}>
        <View style={{ flex: 1 }}>
          <Text style={styles.expenseCategory}>{item.category}</Text>
          <Text style={styles.expenseDate}>{dateStr}</Text>
          {item.note ? <Text style={styles.expenseNote}>{item.note}</Text> : null}
        </View>
        <Text style={styles.expenseAmount}>-₱{item.amount.toFixed(2)}</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.summaryCard}>
        <View style={styles.roiHeader}>
          <TrendingUp color="#fff" size={24} />
          <Text style={styles.roiTitle}>Projected ROI</Text>
        </View>
        
        <View style={styles.roiGrid}>
          <View style={styles.roiCol}>
            <Text style={styles.roiLabel}>Total Investment</Text>
            <Text style={styles.roiValue}>₱{totalExpenses.toFixed(0)}</Text>
          </View>
          <View style={styles.roiCol}>
            <Text style={styles.roiLabel}>Gross Revenue</Text>
            <Text style={styles.roiValue}>₱{grossRevenue.toFixed(0)}</Text>
          </View>
        </View>
        
        <View style={styles.roiResultRow}>
          <View>
            <Text style={styles.roiLabel}>Net Profit</Text>
            <Text style={[styles.roiResultValue, netProfit < 0 && {color: '#ffcdd2'}]}>
              ₱{netProfit.toFixed(0)}
            </Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.roiLabel}>ROI %</Text>
            <Text style={[styles.roiResultValue, roiPercent < 0 && {color: '#ffcdd2'}]}>
              {roiPercent.toFixed(1)}%
            </Text>
          </View>
        </View>

        <View style={styles.marketPriceInput}>
          <Text style={styles.marketPriceLabel}>Current Market Price (₱/kg):</Text>
          <TextInput 
            style={styles.input}
            keyboardType="numeric"
            value={marketPrice}
            onChangeText={setMarketPrice}
          />
        </View>
      </View>

      <View style={styles.listHeader}>
        <Text style={styles.listTitle}>Expense Ledger</Text>
        <TouchableOpacity onPress={() => navigation.navigate('ExpenseEntry')} style={{flexDirection:'row', alignItems:'center'}}>
          <PlusCircle color="#1976d2" size={20} style={{marginRight: 4}}/>
          <Text style={{color: '#1976d2', fontWeight: 'bold'}}>Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={expenses.slice().reverse()}
        keyExtractor={item => item.id}
        renderItem={renderExpenseItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={{textAlign: 'center', marginTop: 20, color:'#888'}}>No expenses recorded yet.</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9' },
  summaryCard: { backgroundColor: '#2e7d32', margin: 16, borderRadius: 12, padding: 16, elevation: 4, shadowColor: '#000', shadowOffset: {height: 2, width: 0}, shadowOpacity: 0.2, shadowRadius: 4 },
  roiHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  roiTitle: { fontSize: 18, fontWeight: 'bold', color: '#fff', marginLeft: 8 },
  roiGrid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.2)', paddingBottom: 16 },
  roiCol: { flex: 1 },
  roiLabel: { color: 'rgba(255,255,255,0.8)', fontSize: 13, marginBottom: 4 },
  roiValue: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  roiResultRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  roiResultValue: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  marketPriceInput: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.1)', padding: 8, borderRadius: 8 },
  marketPriceLabel: { color: '#fff', fontSize: 13, flex: 1 },
  input: { backgroundColor: '#fff', borderRadius: 4, paddingHorizontal: 12, paddingVertical: 4, width: 80, textAlign: 'center', fontWeight: 'bold' },
  
  listHeader: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 16, alignItems: 'center', marginBottom: 8 },
  listTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  list: { paddingHorizontal: 16, paddingBottom: 20 },
  expenseItem: { backgroundColor: '#fff', padding: 16, borderRadius: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, borderLeftWidth: 4, borderLeftColor: '#f57f17' },
  expenseCategory: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  expenseDate: { fontSize: 12, color: '#888', marginTop: 2 },
  expenseNote: { fontSize: 13, color: '#666', marginTop: 6, fontStyle: 'italic' },
  expenseAmount: { fontSize: 16, fontWeight: 'bold', color: '#d32f2f' }
});
