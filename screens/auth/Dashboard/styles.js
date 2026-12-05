import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';

export default StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
    paddingBottom: 28,
  },
  errorContainer: {
    flex: 1,
    padding: 24,
    backgroundColor: colors.background,
  },
  error: {
    color: colors.error,
    marginTop: 8,
  },
  intro: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  introText: {
    flex: 1,
  },
  brandName: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  greeting: {
    color: colors.text,
    fontSize: 20,
    fontWeight: 'bold',
  },
  subtitle: {
    color: colors.secondaryText,
    fontSize: 12,
    marginTop: 4,
  },
  languageButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  languageIcon: {
    color: colors.primary,
    fontSize: 19,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  metricCard: {
    width: '48%',
    minHeight: 108,
    marginVertical: 5,
    padding: 12,
  },
  metricIcon: {
    fontSize: 17,
    marginBottom: 6,
  },
  metricTitle: {
    color: colors.secondaryText,
    fontSize: 11,
  },
  metricValue: {
    color: colors.text,
    fontSize: 19,
    fontWeight: 'bold',
    marginTop: 5,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  chartItem: {
    marginTop: 9,
  },
  chartLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  chartLabel: {
    color: colors.text,
    fontSize: 11,
  },
  chartValue: {
    color: colors.text,
    fontSize: 11,
  },
  barTrack: {
    height: 6,
    backgroundColor: '#E5E7EB',
    borderRadius: 99,
    marginTop: 5,
    overflow: 'hidden',
  },
  barFill: {
    height: 6,
    borderRadius: 99,
  },
  quickAccessGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickAccessItem: {
    width: '48%',
  },
  quickCard: {
    minHeight: 76,
    justifyContent: 'center',
    padding: 12,
    marginVertical: 5,
  },
  quickIcon: {
    fontSize: 17,
    marginBottom: 5,
  },
  quickLabel: {
    color: colors.text,
    fontSize: 11,
    fontWeight: '600',
  },
});
