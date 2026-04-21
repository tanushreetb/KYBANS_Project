import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, SafeAreaView, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import { TournamentBracket } from '../components/Tournament/TournamentBracket';
import { COLORS } from '../constants/TournamentStyles';

export default function TournamentScreen() {
  const [n, setN] = useState<number | null>(null);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Stack.Screen options={{ headerShown: false }} />
      
      {!n ? (
        <View style={styles.setupContainer}>
          <Text style={[styles.setupTitle, { color: COLORS.text }]}>Tournament Bracket</Text>
          <Text style={styles.setupDesc}>Choose number of teams</Text>
          
          <View style={styles.optionsRow}>
            {[8, 16, 32].map((val) => (
              <TouchableOpacity 
                key={val} 
                style={styles.optionBtn} 
                onPress={() => setN(val)}
              >
                <Text style={styles.optionVal}>{val}</Text>
                <Text style={styles.optionLabel}>Teams</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ) : (
        <View style={{ flex: 1 }}>
           {/* Header / Controls */}
           <View style={styles.controls}>
             <TouchableOpacity style={styles.backBtn} onPress={() => setN(null)}>
               <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                 <Ionicons name="chevron-back" size={20} color="#4299E1" />
                 <Text style={styles.backBtnText}>Change Teams</Text>
               </View>
             </TouchableOpacity>
             
             <View style={{ alignItems: 'center' }}>
               <Text style={styles.infoText}>{n} TEAMS BRACKET</Text>
             </View>

             <View style={{ width: 80 }} /> {/* Spacer */}
           </View>

           <TournamentBracket n={n} />
        </View>
      )}

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  setupContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#FFFFFF',
  },
  setupTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  setupDesc: {
    color: '#718096',
    marginBottom: 40,
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  optionBtn: {
    width: 90,
    height: 90,
    backgroundColor: '#F7FAFC',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionVal: {
    color: '#2B6CB0',
    fontSize: 24,
    fontWeight: 'bold',
  },
  optionLabel: {
    color: '#718096',
    fontSize: 12,
  },
  controls: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 20,
      paddingVertical: 12,
      backgroundColor: '#FFF',
      borderBottomWidth: 1,
      borderBottomColor: '#F7FAFC',
  },
  backBtn: {
      padding: 4,
  },
  backBtnText: {
      color: '#4299E1',
      fontWeight: '600',
  },
  infoText: {
      color: '#A0AEC0',
      fontSize: 12,
      fontWeight: 'bold',
      textTransform: 'uppercase',
  }
});
