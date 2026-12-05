import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useLanguage } from '../../i18n';

export default function RiskCustomerItem({
  customer,
  daysInactive,
  lastPurchaseDate,
  totalSpent = 0,
}) {
  const { t, language } = useLanguage();

  const locale =
    language === 'en' ? 'en-US' : language === 'es' ? 'es-ES' : 'pt-BR';

  const formattedTotal = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'BRL',
  }).format(Number(totalSpent) || 0);

  const daysLabel =
    daysInactive === null || daysInactive === undefined
      ? t('neverPurchased')
      : `${daysInactive} ${t('daysWithoutPurchase')}`;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.infoCol}>
          <Text style={styles.name}>
            {customer?.nome || t('customerWithoutName')}
          </Text>

          {customer?.email ? (
            <Text style={styles.contact}>{customer.email}</Text>
          ) : null}

          {customer?.telefone ? (
            <Text style={styles.contact}>{customer.telefone}</Text>
          ) : null}
        </View>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>{daysLabel}</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          {t('lastPurchase')}:{' '}
          <Text style={styles.footerStrong}>
            {lastPurchaseDate || t('noneRecorded')}
          </Text>
        </Text>

        <Text style={styles.footerText}>
          {t('purchaseHistory')}:{' '}
          <Text style={styles.footerStrong}>{formattedTotal}</Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  infoCol: {
    flex: 1,
    marginRight: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  contact: {
    fontSize: 13,
    color: '#4B5563',
    marginTop: 2,
  },
  badge: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#DC2626',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 10,
  },
  footerText: {
    fontSize: 12,
    color: '#6B7280',
  },
  footerStrong: {
    fontWeight: '600',
    color: '#111827',
  },
});