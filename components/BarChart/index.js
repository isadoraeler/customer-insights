import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useLanguage } from '../../i18n';

export default function BarChart({
  title,
  data = [],
  formatValue,
  barColor = '#2563EB',
}) {
  const { t, language } = useLanguage();

  const locale =
    language === 'en' ? 'en-US' : language === 'es' ? 'es-ES' : 'pt-BR';

  const formatarValor =
    formatValue ||
    ((valor) =>
      new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: 'BRL',
      }).format(Number(valor) || 0));

  const maxValue = data.reduce(
    (max, item) => Math.max(max, Number(item.value || 0)),
    0
  );

  return (
    <View style={styles.card}>
      {title ? <Text style={styles.title}>{title}</Text> : null}

      {data.length === 0 ? (
        <Text style={styles.empty}>{t('noChartData')}</Text>
      ) : (
        data.map((item, idx) => {
          const val = Number(item.value || 0);
          const percent = maxValue > 0 ? (val / maxValue) * 100 : 0;
          const barWidth = val > 0 ? Math.max(percent, 4) : 0;

          return (
            <View key={item.label || idx} style={styles.row}>
              <Text style={styles.label} numberOfLines={1}>
                {item.label}
              </Text>

              <View style={styles.track}>
                <View
                  style={[
                    styles.fill,
                    { width: `${barWidth}%`, backgroundColor: barColor },
                  ]}
                />
              </View>

              <Text style={styles.value} numberOfLines={1}>
                {formatarValor(val)}
              </Text>
            </View>
          );
        })
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  empty: {
    fontSize: 13,
    color: '#6B7280',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  label: {
    width: 90,
    fontSize: 13,
    color: '#374151',
    marginRight: 8,
  },
  track: {
    flex: 1,
    height: 16,
    backgroundColor: '#E5E7EB',
    borderRadius: 8,
    overflow: 'hidden',
    marginRight: 8,
  },
  fill: {
    height: '100%',
    borderRadius: 8,
  },
  value: {
    width: 95,
    fontSize: 12,
    fontWeight: '600',
    color: '#111827',
    textAlign: 'right',
  },
});