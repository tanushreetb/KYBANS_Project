import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TournamentStyles, COLORS } from '../../constants/TournamentStyles';

export interface Team {
  id: string;
  name: string;
  logo: string;
}

interface TeamSlotProps {
  team?: Team;
  onSelect: () => void;
  onDelete?: () => void;
  isWinner?: boolean;
  isLoser?: boolean;
  side?: 'left' | 'right';
}

export const TeamSlot: React.FC<TeamSlotProps> = ({ 
  team, 
  onSelect, 
  onDelete,
  isWinner,
  isLoser,
  side = 'left'
}) => {
  const isRight = side === 'right';

  return (
    <View style={[
      TournamentStyles.slot,
      { backgroundColor: '#FFF', borderColor: '#E2E8F0', borderRadius: 0 },
      isWinner && TournamentStyles.slotWinner,
      isLoser && TournamentStyles.slotLoser,
      isRight && { flexDirection: 'row-reverse', justifyContent: 'center', paddingHorizontal: 15 }
    ]}>
      <TouchableOpacity 
        style={{ 
          flex: 1, 
          flexDirection: isRight ? 'row-reverse' : 'row', 
          alignItems: 'center', 
          justifyContent: isRight ? 'center' : 'flex-start',
          borderRadius: 0 
        }}
        onPress={onSelect}
      >
        {team ? (
          <>
            {isWinner ? (
              <View style={{ 
                width: 24, height: 24, borderRadius: 0, backgroundColor: COLORS.winner, 
                [isRight ? 'marginLeft' : 'marginRight']: 8, 
                justifyContent: 'center', alignItems: 'center' 
              }}>
                 <Ionicons name="checkmark" size={14} color="white" />
              </View>
            ) : (
              <Image source={{ uri: team.logo }} style={[TournamentStyles.teamLogo, { borderRadius: 0, [isRight ? 'marginLeft' : 'marginRight']: 8, marginHorizontal: 0 }]} />
            )}
            <Text style={[TournamentStyles.teamName, { color: COLORS.text, textAlign: isRight ? 'right' : 'left' }]} numberOfLines={1}>
              {team.name}
            </Text>
          </>
        ) : (
          <>
            <Text style={[TournamentStyles.emptyText, { color: '#A0AEC0', fontStyle: 'italic', flex: 1, textAlign: isRight ? 'right' : 'left' }]}>Winner</Text>
          </>
        )}
      </TouchableOpacity>


      {team && (
        <TouchableOpacity onPress={onDelete} style={TournamentStyles.deleteButton}>
          <Ionicons name="close" size={16} color="#A0AEC0" />
        </TouchableOpacity>
      )}
    </View>
  );
};


