import React from 'react';
import { View, Text, Modal, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Team } from './TeamSlot';
import { COLORS } from '../../constants/TournamentStyles';

interface WinnerSelectorProps {
  visible: boolean;
  team1?: Team;
  team2?: Team;
  onSelect: (team: Team) => void;
  onClose: () => void;
}

export const WinnerSelector: React.FC<WinnerSelectorProps> = ({
  visible,
  team1,
  team2,
  onSelect,
  onClose
}) => {
  if (!team1 || !team2) return null;

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.content}>
          <Text style={styles.title}>Who won this match?</Text>
          
          <View style={styles.options}>
            <TouchableOpacity 
              style={styles.option} 
              onPress={() => onSelect(team1)}
            >
              <Image source={{ uri: team1.logo }} style={styles.logo} />
              <Text style={styles.teamName}>{team1.name}</Text>
            </TouchableOpacity>

            <Text style={styles.vs}>VS</Text>

            <TouchableOpacity 
              style={styles.option} 
              onPress={() => onSelect(team2)}
            >
              <Image source={{ uri: team2.logo }} style={styles.logo} />
              <Text style={styles.teamName}>{team2.name}</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.cancel} onPress={onClose}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  content: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 32,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 30,
  },
  options: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 30,
  },
  option: {
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#F7FAFC',
    width: 130,
    borderWidth: 1,
    borderColor: '#EDF2F7',
  },
  logo: {
    width: 64,
    height: 64,
    marginBottom: 12,
    borderRadius: 32,
    backgroundColor: '#EDF2F7',
  },
  teamName: {
    color: COLORS.text,
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 14,
  },
  vs: {
    color: '#CBD5E0',
    fontWeight: '900',
    fontSize: 20,
  },
  cancel: {
    marginTop: 10,
    padding: 10,
  },
  cancelText: {
    color: '#718096',
    fontSize: 14,
    fontWeight: '600',
  }
});
