import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Modal, FlatList, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TournamentStyles, COLORS, LAYOUT } from '../../constants/TournamentStyles';
import { Team, TeamSlot } from './TeamSlot';
import { BracketMatch } from './BracketMatch';
import { WinnerSelector } from './WinnerSelector';

interface MatchState {
  id: string;
  side: 'left' | 'right' | 'center';
  round: number;
  team1Id?: string;
  team2Id?: string;
  winnerId?: string;
}

const DUMMY_TEAMS: Team[] = [
  { id: '1', name: 'The Swords', logo: 'https://cdn-icons-png.flaticon.com/512/1037/1037213.png' },
  { id: '2', name: 'Desert Wolves', logo: 'https://cdn-icons-png.flaticon.com/512/1037/1037233.png' },
  { id: '3', name: 'Phoenix Fire', logo: 'https://cdn-icons-png.flaticon.com/512/1037/1037255.png' },
  { id: '4', name: 'Iron Shields', logo: 'https://cdn-icons-png.flaticon.com/512/1037/1037277.png' },
  { id: '5', name: 'Storm Bolts', logo: 'https://cdn-icons-png.flaticon.com/512/1037/1037299.png' },
  { id: '6', name: 'Golden Crowns', logo: 'https://cdn-icons-png.flaticon.com/512/1037/1037321.png' },
  { id: '7', name: 'Cyber Stars', logo: 'https://cdn-icons-png.flaticon.com/512/1037/1037343.png' },
  { id: '8', name: 'Sea Anchors', logo: 'https://cdn-icons-png.flaticon.com/512/1037/1037365.png' },
  { id: '9', name: 'Silent Ninjas', logo: 'https://cdn-icons-png.flaticon.com/512/1037/1037387.png' },
  { id: '10', name: 'Frost Giants', logo: 'https://cdn-icons-png.flaticon.com/512/1037/1037409.png' },
  { id: '11', name: 'Magic Mages', logo: 'https://cdn-icons-png.flaticon.com/512/1037/1037431.png' },
  { id: '12', name: 'Primal Orcs', logo: 'https://cdn-icons-png.flaticon.com/512/1037/1037453.png' },
  { id: '13', name: 'Night Hunters', logo: 'https://cdn-icons-png.flaticon.com/512/1037/1037475.png' },
  { id: '14', name: 'Lunar Knights', logo: 'https://cdn-icons-png.flaticon.com/512/1037/1037497.png' },
  { id: '15', name: 'Solar Flare', logo: 'https://cdn-icons-png.flaticon.com/512/1037/1037519.png' },
  { id: '16', name: 'Deep Dragons', logo: 'https://cdn-icons-png.flaticon.com/512/1037/1037541.png' },
];

export const TournamentBracket: React.FC<{ n?: number }> = ({ n = 16 }) => {
  const [matches, setMatches] = useState<Record<string, MatchState>>(() => {
    const initialMatches: Record<string, MatchState> = {};
    const rounds = Math.log2(n);

    // Round 0 to Round (rounds - 2) are mirrored
    for (let r = 0; r < rounds - 1; r++) {
      const matchCountPerSide = Math.pow(2, rounds - r - 2);
      for (let i = 0; i < matchCountPerSide; i++) {
        initialMatches[`round_${r}_left_${i}`] = { id: `round_${r}_left_${i}`, side: 'left', round: r };
        initialMatches[`round_${r}_right_${i}`] = { id: `round_${r}_right_${i}`, side: 'right', round: r };
      }
    }

    // Final match (Round rounds - 1)
    initialMatches['final'] = { id: 'final', side: 'center', round: rounds - 1 };
    
    // 3rd place match
    initialMatches['third_place'] = { id: 'third_place', side: 'center', round: -1 };

    return initialMatches;
  });

  const [selectionModal, setSelectionModal] = useState<{ matchId: string, slotIndex: 1 | 2 } | null>(null);
  const [winnerModal, setWinnerModal] = useState<string | null>(null);

  const selectedTeamIds = useMemo(() => {
    const ids = new Set<string>();
    Object.values(matches).forEach(m => {
      if (m.round === 0) {
        if (m.team1Id) ids.add(m.team1Id);
        if (m.team2Id) ids.add(m.team2Id);
      }
    });
    return ids;
  }, [matches]);

  const availableTeams = useMemo(() => {
    return DUMMY_TEAMS.filter(t => !selectedTeamIds.has(t.id));
  }, [selectedTeamIds]);

  const getTeam = (id?: string) => DUMMY_TEAMS.find(t => t.id === id);

  const handleSelectTeam = (team: Team) => {
    if (!selectionModal) return;
    const { matchId, slotIndex } = selectionModal;
    
    setMatches(prev => ({
      ...prev,
      [matchId]: {
        ...prev[matchId],
        [slotIndex === 1 ? 'team1Id' : 'team2Id']: team.id
      }
    }));
    setSelectionModal(null);
  };

  const handleDeleteTeam = (matchId: string, slotIndex: 1 | 2) => {
    setMatches(prev => {
      const newMatches = { ...prev };
      newMatches[matchId] = {
        ...newMatches[matchId],
        [slotIndex === 1 ? 'team1Id' : 'team2Id']: undefined,
        winnerId: undefined
      };
      
      // Cascade deletions to next rounds
      // (Simplified logic: if a team is deleted at round 0, it removes them from all subsequent rounds)
      // For this prototype, we'll just clear the winner of the current match.
      
      return newMatches;
    });
  };

  const handleSetWinner = (winner: Team) => {
    if (!winnerModal) return;
    const matchId = winnerModal;
    const match = matches[matchId];
    
    setMatches(prev => {
      const newMatches = { ...prev };
      newMatches[matchId] = { ...prev[matchId], winnerId: winner.id };

      // Move winner to next round
      const rounds = Math.log2(n);
      if (match.round < rounds - 2) {
        const nextRound = match.round + 1;
        const nextIndex = Math.floor(parseInt(matchId.split('_').pop()!) / 2);
        const nextSlot = parseInt(matchId.split('_').pop()!) % 2 === 0 ? 'team1Id' : 'team2Id';
        const nextMatchId = `round_${nextRound}_${match.side}_${nextIndex}`;
        
        newMatches[nextMatchId] = {
          ...prev[nextMatchId],
          [nextSlot]: winner.id
        };
      } else if (match.round === rounds - 2) {
        // Semifinal winner moves to final
        const nextSlot = match.side === 'left' ? 'team1Id' : 'team2Id';
        newMatches['final'] = {
          ...prev['final'],
          [nextSlot]: winner.id
        };
        
        // Semifinal loser moves to 3rd place match
        const loserId = match.team1Id === winner.id ? match.team2Id : match.team1Id;
        newMatches['third_place'] = {
          ...prev['third_place'],
          [nextSlot]: loserId
        };
      }

      return newMatches;
    });
    setWinnerModal(null);
  };

  const renderRound = (side: 'left' | 'right', roundIndex: number) => {
    const rounds = Math.log2(n);
    const matchCount = Math.pow(2, rounds - roundIndex - 2);
    const matchHeight = LAYOUT.BASE_HEIGHT * Math.pow(2, roundIndex);
    
    const matchesList = [];
    for (let i = 0; i < matchCount; i++) {
        const matchId = `round_${roundIndex}_${side}_${i}`;
        const match = matches[matchId];
        matchesList.push(
        <View key={matchId}>
          <BracketMatch
            matchId={matchId}
            team1={getTeam(match.team1Id)}
            team2={getTeam(match.team2Id)}
            winner={getTeam(match.winnerId)}
            side={side}
            round={roundIndex}
            matchHeight={matchHeight}
            onSelectTeam1={() => roundIndex === 0 && setSelectionModal({ matchId, slotIndex: 1 })}
            onSelectTeam2={() => roundIndex === 0 && setSelectionModal({ matchId, slotIndex: 2 })}
            onDeleteTeam1={() => roundIndex === 0 && handleDeleteTeam(matchId, 1)}
            onDeleteTeam2={() => roundIndex === 0 && handleDeleteTeam(matchId, 2)}
            onSelectWinner={() => match.team1Id && match.team2Id && setWinnerModal(matchId)}
            showLines={true} // All rounds connect forward
          />
        </View>

        );
    }
    return (
      <View style={[TournamentStyles.roundColumn, { height: bracketHeight }]}>
        <View style={{ flex: 1, justifyContent: 'center' }}>
          {matchesList}
        </View>
      </View>
    );
  };

  React.useEffect(() => {
    const rounds = Math.log2(n);
    const initialMatches: Record<string, MatchState> = {};
    
    for (let r = 0; r < rounds - 1; r++) {
      const matchCountPerSide = Math.pow(2, rounds - r - 2);
      for (let i = 0; i < matchCountPerSide; i++) {
        initialMatches[`round_${r}_left_${i}`] = { id: `round_${r}_left_${i}`, side: 'left', round: r };
        initialMatches[`round_${r}_right_${i}`] = { id: `round_${r}_right_${i}`, side: 'right', round: r };
      }
    }
    initialMatches['final'] = { id: 'final', side: 'center', round: rounds - 1 };
    initialMatches['third_place'] = { id: 'third_place', side: 'center', round: -1 };
    
    setMatches(initialMatches);
  }, [n]);

  const rounds = Math.log2(n);
  const semiFinalHeight = LAYOUT.BASE_HEIGHT * Math.pow(2, rounds - 2);
  const bracketHeight = (n / 2) * LAYOUT.BASE_HEIGHT;

  return (
    <View style={TournamentStyles.container}>
      <ScrollView bounces={false} contentContainerStyle={{ paddingVertical: 20 }}>
        <ScrollView 
          horizontal 
          bounces={false}
          contentContainerStyle={{ paddingHorizontal: 40, minHeight: bracketHeight + 100 }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', height: bracketHeight + 100 }}>
            {/* Left Side */}
            {Array.from({ length: rounds - 1 }).map((_, i) => renderRound('left', i))}

            {/* Center (Finals) */}
            <View style={[TournamentStyles.roundColumn, { alignItems: 'center', width: 450, height: bracketHeight, justifyContent: 'center' }]}>
              <View style={{ height: bracketHeight, width: '100%', justifyContent: 'center', alignItems: 'center' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                  <View style={{ height: 100, justifyContent: 'center' }}>
                    <TeamSlot 
                      team={getTeam(matches['final'].team1Id)} 
                      onSelect={() => matches['final'].team1Id && matches['final'].team2Id && setWinnerModal('final')}
                      onDelete={() => {}}
                      side="left"
                    />
                  </View>
                  
                  <Text style={[styles.vsText, { marginHorizontal: 30 }]}>VS</Text>

                  <View style={{ height: 100, justifyContent: 'center' }}>
                    <TeamSlot 
                      team={getTeam(matches['final'].team2Id)} 
                      onSelect={() => matches['final'].team1Id && matches['final'].team2Id && setWinnerModal('final')}
                      onDelete={() => {}}
                      side="right"
                    />
                  </View>
                </View>


                {matches['final']?.winnerId && (
                  <View style={[styles.winnerAnnounce, { position: 'absolute', bottom: 40 }]}>
                      <Ionicons name="trophy" size={24} color={COLORS.winner} />
                      <Text style={styles.winnerName}>{getTeam(matches['final'].winnerId)?.name} CHAMPION!</Text>
                  </View>
                )}
              </View>

              <View style={{ position: 'absolute', bottom: 0, alignItems: 'center' }}>
                <Text style={styles.centerTitle}>3RD PLACE MATCH</Text>
                <BracketMatch
                  matchId="third_place"
                  team1={getTeam(matches['third_place'].team1Id)}
                  team2={getTeam(matches['third_place'].team2Id)}
                  winner={getTeam(matches['third_place'].winnerId)}
                  side="left"
                  round={99}
                  matchHeight={LAYOUT.BASE_HEIGHT}
                  onSelectTeam1={() => {}}
                  onSelectTeam2={() => {}}
                  onDeleteTeam1={() => {}}
                  onDeleteTeam2={() => {}}
                  onSelectWinner={() => matches['third_place'].team1Id && matches['third_place'].team2Id && setWinnerModal('third_place')}
                  showLines={false}
                />
              </View>

            </View>

            {/* Right Side */}
            {Array.from({ length: rounds - 1 }).reverse().map((_, i) => renderRound('right', rounds - 2 - i))}
          </View>
        </ScrollView>
      </ScrollView>



      {/* Team Selection Modal */}
      <Modal visible={!!selectionModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select a Team</Text>
              <TouchableOpacity onPress={() => setSelectionModal(null)}>
                <Ionicons name="close" size={24} color="white" />
              </TouchableOpacity>
            </View>
            <FlatList
              data={availableTeams}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity 
                  style={styles.teamItem} 
                  onPress={() => handleSelectTeam(item)}
                >
                  <Image source={{ uri: item.logo }} style={styles.teamItemLogo} />
                  <Text style={styles.teamItemName}>{item.name}</Text>
                </TouchableOpacity>
              )}
              ListEmptyComponent={() => (
                <Text style={styles.noTeams}>No more teams available</Text>
              )}
            />
          </View>
        </View>
      </Modal>

      {/* Winner Selector */}
      {winnerModal && (
        <WinnerSelector
          visible={!!winnerModal}
          team1={getTeam(matches[winnerModal].team1Id)}
          team2={getTeam(matches[winnerModal].team2Id)}
          onSelect={handleSetWinner}
          onClose={() => setWinnerModal(null)}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  centerTitle: {
    color: COLORS.textSecondary,
    fontWeight: '900',
    fontSize: 14,
    marginBottom: 10,
    letterSpacing: 2,
  },
  vsText: {
    fontSize: 24,
    fontWeight: '900',
    color: '#CBD5E0',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    height: '60%',
    backgroundColor: '#FFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  teamItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F7FAFC',
  },
  teamItemLogo: {
    width: 40,
    height: 40,
    marginRight: 16,
    borderRadius: 20,
  },
  teamItemName: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '500',
  },
  noTeams: {
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 40,
  },
  winnerAnnounce: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#E6FFFA',
      padding: 15,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: COLORS.winner,
  },
  winnerName: {
      color: COLORS.winner,
      fontWeight: 'bold',
      marginLeft: 10,
      fontSize: 16,
  }
});
