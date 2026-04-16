import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { differenceInDays, addDays } from 'date-fns';

// Helper to determine feed amount based on weight
const getFeedRequirement = (weight) => {
  if (weight < 80) return 2.5; // Early Finisher (60-80kg)
  if (weight < 100) return 3.0; // Mid Finisher (80-100kg)
  return 3.2; // Late Finisher (100-120kg)
};

export const useStore = create(
  persist(
    (set, get) => ({
      _hasHydrated: false,
      setHasHydrated: (state) => set({ _hasHydrated: state }),

      // 1. Pig Profile
      pig_profile: null, // { startDate, initialWeight, pigName, currentWeight }
      setPigProfile: (profile) => set({ pig_profile: { ...profile, currentWeight: profile.initialWeight } }),

      // 2. Day Logs
      // Format: { '1': { feeding: false, cleaning: false, health: { behavior: 'Normal', appetite: 'Normal', waste: 'Normal' }, completed: false }, ... }
      day_logs: {},
      
      updateDayLog: (day, updates) => set((state) => {
        const existing = state.day_logs[day] || { 
          feeding: false, 
          cleaning: false, 
          health: { behavior: null, appetite: null, waste: null },
          completed: false
        };
        const updated = { ...existing, ...updates };

        // Check completion gate
        if (updated.feeding && updated.cleaning && updated.health?.behavior && updated.health?.appetite && updated.health?.waste) {
          updated.completed = true;
        }

        return {
          day_logs: {
            ...state.day_logs,
            [day]: updated
          }
        };
      }),

      // 3. Weekly Weight Logs
      weigh_ins: [], // [{ day, weight, adg, date }]
      addWeighIn: (day, weight) => set((state) => {
        const prevWeighIn = state.weigh_ins[state.weigh_ins.length - 1];
        const previousWeight = prevWeighIn ? prevWeighIn.weight : state.pig_profile.initialWeight;
        const daysSinceLast = prevWeighIn ? (day - prevWeighIn.day) : day;
        
        const adg = daysSinceLast > 0 ? (weight - previousWeight) / daysSinceLast : 0; // kg/day
        
        return {
          weigh_ins: [...state.weigh_ins, { day, weight, adg, date: new Date().toISOString() }],
          pig_profile: { ...state.pig_profile, currentWeight: weight }
        };
      }),

      // 4. Expenses
      expenses: [], // [{ id, date, category, amount, note }]
      addExpense: (expense) => set((state) => ({
        expenses: [...state.expenses, { ...expense, id: Date.now().toString() }]
      })),

      // 5. Config
      feed_price: 35, // default PHP per kg
      setFeedPrice: (price) => set({ feed_price: price }),
      
      notification_settings: { morningTime: '06:00', afternoonTime: '15:00', vitaminFrequency: 'weekly' },
      setNotificationSettings: (settings) => set({ notification_settings: settings }),

      // Global helpers
      getCurrentDay: () => {
        const profile = get().pig_profile;
        if (!profile) return 1;
        const start = new Date(profile.startDate);
        const today = new Date();
        const diff = differenceInDays(today, start) + 1; // Day 1 is start date
        return Math.min(Math.max(diff, 1), 120);
      },
      
      getFeedAllowanceForToday: () => {
        const weight = get().pig_profile?.currentWeight || 65;
        const total = getFeedRequirement(weight);
        return { total, perMeal: total / 2 };
      }
    }),
    {
      name: 'swinetrack-storage',
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => (state) => {
        state.setHasHydrated(true);
      }
    }
  )
);
