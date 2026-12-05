import { StyleSheet } from 'react-native';
import { colors } from '../../../../theme/colors';

export default StyleSheet.create({
  linha: {
    flexDirection: 'row',
    marginTop: 8,
  },
  item: {
    flex: 1,
    backgroundColor: colors.background,
    borderRadius: 10,
    padding: 12,
    marginHorizontal: 4,
  },
  valor: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
  },
  titulo: {
    marginTop: 4,
    fontSize: 12,
    color: colors.secondaryText,
  },
});