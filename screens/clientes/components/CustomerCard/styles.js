import { StyleSheet } from 'react-native';
import { colors } from '../../../../theme/colors';

export default StyleSheet.create({
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  info: {
    flex: 1,
    marginRight: 12,
  },
  nome: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  detalhe: {
    fontSize: 14,
    color: colors.secondaryText,
    marginTop: 2,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  footerText: {
    fontSize: 12,
    color: colors.secondaryText,
  },
  total: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.text,
  },
});