import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useLanguage } from '../../i18n';

const ROUTES = [
  { route: 'Compras', label: 'purchases', icon: '▣' },
  { route: 'Análise de vendas', label: 'salesAnalysis', icon: '▥' },
  { route: 'Campanhas', label: 'campaigns', icon: '♧' },
  { route: 'Clientes em risco', label: 'atRiskCustomers', icon: '△' },
];

export default function VendasNavBar({ activeRoute }) {
  const navigation = useNavigation();
  const { t } = useLanguage();

  return (
    <View style={styles.container}>
      {ROUTES.map((item) => {
        const active = activeRoute === item.route;
        return (
          <TouchableOpacity
            key={item.route}
            style={styles.item}
            onPress={() => navigation.navigate(item.route)}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
          >
            <View style={[styles.iconWrap, active && styles.activeIconWrap]}>
              <Text style={[styles.icon, active && styles.activeText]}>{item.icon}</Text>
            </View>
            <Text numberOfLines={1} style={[styles.label, active && styles.activeText]}>
              {t(item.label)}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingTop: 7,
    paddingBottom: 5,
  },
  item: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  iconWrap: {
    width: 42,
    height: 27,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeIconWrap: { backgroundColor: '#EEF2FF' },
  icon: { color: '#6B7280', fontSize: 16, fontWeight: '700' },
  label: { color: '#6B7280', fontSize: 10, fontWeight: '400', marginTop: 2 },
  activeText: { color: '#4F46E5', fontWeight: '700' },
});