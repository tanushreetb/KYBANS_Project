import { StyleSheet } from 'react-native';

export const COLORS = {
  background: '#F8F9FA',
  surface: '#FFFFFF',
  surfaceDark: '#EDF2F7',
  accent: '#2B6CB0', // Soft blue for accents
  accentLight: '#4299E1',
  winner: '#48BB78', // Clear Green
  loser: '#F56565',  // Clear Red
  text: '#2D3748',
  textSecondary: '#718096',
  border: '#E2E8F0',
  glass: 'rgba(255, 255, 255, 0.8)',
  glassDark: 'rgba(255, 255, 255, 0.95)',
};

export const LAYOUT = {
  BASE_HEIGHT: 100,
  SLOT_HEIGHT: 44,
  MATCH_WIDTH: 180,
  SLOT_WIDTH: 160,
};

export const TournamentStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingBottom: 20,
  },
  logo: {
    width: 60,
    height: 60,
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.accent,
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginTop: 4,
  },
  bracketContainer: {
    flex: 1,
  },
  roundColumn: {
    justifyContent: 'center',
    paddingHorizontal: 30,
    zIndex: 1,
    height: 480, // Target height for 16 teams
  },
  matchContainer: {
    marginVertical: 0, // Controlled by dynamic height
    position: 'relative',
    width: LAYOUT.MATCH_WIDTH,
  },
  slot: {
    width: LAYOUT.SLOT_WIDTH,
    height: LAYOUT.SLOT_HEIGHT,
    backgroundColor: COLORS.surface,
    borderRadius: 0,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    backgroundColor: COLORS.surface,
  },
  slotActive: {
    borderColor: '#444',
    backgroundColor: '#222',
  },
  slotWinner: {
    borderColor: COLORS.winner,
    backgroundColor: 'rgba(16, 185, 129, 0.08)',
    shadowColor: COLORS.winner,
    shadowOpacity: 0.2,
  },
  slotLoser: {
    borderColor: COLORS.loser,
    backgroundColor: 'rgba(239, 68, 68, 0.05)',
    opacity: 0.7,
  },
  roundHeader: {
    marginBottom: 20,
    alignItems: 'center',
    height: 40,
  },
  roundHeaderText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  roundHeaderLine: {
    height: 2,
    width: 30,
    backgroundColor: COLORS.accent,
    marginTop: 4,
  },
  teamLogo: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginRight: 8,
    backgroundColor: COLORS.border,
  },
  teamName: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '600',
    flex: 1,
  },
  emptyText: {
    color: COLORS.textSecondary,
    fontSize: 10,
    fontStyle: 'italic',
  },
  deleteButton: {
    padding: 4,
  },
  matchInteraction: {
    position: 'absolute',
    right: -25,
    top: '50%',
    marginTop: -10,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  matchInteractionActive: {
    borderColor: COLORS.accent,
    backgroundColor: COLORS.surfaceDark,
  },
  line: {
    position: 'absolute',
    zIndex: 0,
  }
});
