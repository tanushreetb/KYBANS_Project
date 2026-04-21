import React from 'react';
// BRACKET_STYLE_V3_SQUARE
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { TeamSlot, Team } from './TeamSlot';
import { COLORS, LAYOUT } from '../../constants/TournamentStyles';

interface BracketMatchProps {
  matchId: string;
  team1?: Team;
  team2?: Team;
  onSelectTeam1: () => void;
  onSelectTeam2: () => void;
  onDeleteTeam1: () => void;
  onDeleteTeam2: () => void;
  onSelectWinner: () => void;
  winner?: Team;
  side: 'left' | 'right';
  round: number;
  showLines?: boolean;
  matchHeight: number;
}

export const BracketMatch: React.FC<BracketMatchProps> = ({
  team1,
  team2,
  onSelectTeam1,
  onSelectTeam2,
  onDeleteTeam1,
  onDeleteTeam2,
  onSelectWinner,
  winner,
  side,
  round,
  showLines = true,
  matchHeight
}) => {
  const isWinner1 = winner && team1 && winner.id === team1.id;
  const isWinner2 = winner && team2 && winner.id === team2.id;
  
  // Vertical spacing between slots within a match
  const slotSpacing = matchHeight / 2;

  return (
    <View style={[styles.container, { height: matchHeight }]}>
      <View style={[styles.slotsContainer, { height: matchHeight }]}>
        <View style={{ height: matchHeight / 2, justifyContent: 'center' }}>
          <TeamSlot 
            team={team1} 
            onSelect={onSelectTeam1} 
            onDelete={onDeleteTeam1} 
            isWinner={isWinner1}
            isLoser={winner && team1 && !isWinner1}
            side={side}
          />
        </View>
        <View style={{ height: matchHeight / 2, justifyContent: 'center' }}>
          <TeamSlot 
            team={team2} 
            onSelect={onSelectTeam2} 
            onDelete={onDeleteTeam2} 
            isWinner={isWinner2}
            isLoser={winner && team2 && !isWinner2}
            side={side}
          />
        </View>
      </View>


      {/* Bracket Lines */}
      {showLines && (

        <View 
          style={[
            styles.linesContainer,
            { height: matchHeight, [side === 'left' ? 'right' : 'left']: -60 },
          ]}
          pointerEvents="box-none"
        >
          <Svg height={matchHeight} width={60} pointerEvents="none">
            {/* Upper Branch (from Slot 1) */}
            <Path
              d={side === 'left' 
                ? `M 0 ${matchHeight/4} L 30 ${matchHeight/4} L 30 ${matchHeight/2}` 
                : `M 60 ${matchHeight/4} L 30 ${matchHeight/4} L 30 ${matchHeight/2}`}
              stroke={isWinner1 ? COLORS.winner : (isWinner2 ? COLORS.loser : COLORS.border)}
              strokeWidth={winner ? "2" : "1"}
              fill="none"
              strokeLinecap="square"
            />
            {/* Lower Branch (from Slot 2) */}
            <Path
              d={side === 'left' 
                ? `M 0 ${matchHeight*0.75} L 30 ${matchHeight*0.75} L 30 ${matchHeight/2}` 
                : `M 60 ${matchHeight*0.75} L 30 ${matchHeight*0.75} L 30 ${matchHeight/2}`}
              stroke={isWinner2 ? COLORS.winner : (isWinner1 ? COLORS.loser : COLORS.border)}
              strokeWidth={winner ? "2" : "1"}
              fill="none"
              strokeLinecap="square"
            />
            {/* Outcome Line (to next round) */}
            <Path
              d={side === 'left'
                ? `M 30 ${matchHeight/2} L 60 ${matchHeight/2}`
                : `M 30 ${matchHeight/2} L 0 ${matchHeight/2}`}
              stroke={winner ? COLORS.winner : COLORS.border}
              strokeWidth={winner ? "2" : "1"}
              fill="none"
              strokeLinecap="square"
            />
          </Svg>

          {/* Interactive Junction Point (Hub) */}
          <TouchableOpacity 
            style={[
              styles.matchHub,
              { 
                top: matchHeight / 2 - 6,
                left: 30 - 6,
              }
            ]}
            onPress={onSelectWinner}
            activeOpacity={0.6}
          />

        </View>
      )}



    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: LAYOUT.MATCH_WIDTH,
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  slotsContainer: {
    width: LAYOUT.SLOT_WIDTH,
  },
  roundColumn: {
    paddingHorizontal: 20,
    zIndex: 1,
    height: LAYOUT.BASE_HEIGHT * 8, // Fixed height for 16 teams alignment
    justifyContent: 'center',
  },
  matchHub: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FF4D4D', // Red dot per user image
    borderWidth: 2,
    borderColor: '#FFF',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    zIndex: 20,
  },
  matchPointActive: {
    borderColor: COLORS.winner,
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
  },
  matchPointText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  linesContainer: {
    position: 'absolute',
    top: 0,
    width: 60,
    height: 100,
  }
});

