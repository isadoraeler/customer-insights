import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useLanguage } from '../../i18n';

export default function CampaignCard({
  campaign,
  totalSales = 0,
  salesCount = 0,
  onEdit,
  onDelete,
}) {
  const { t, language } = useLanguage();

  const locale =
    language === 'en' ? 'en-US' : language === 'es' ? 'es-ES' : 'pt-BR';

  const formattedTotal = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'BRL',
  }).format(Number(totalSales) || 0);

  const discountLabel =
    campaign?.desconto !== undefined &&
    campaign?.desconto !== null &&
    String(campaign.desconto).trim() !== ''
      ? `${campaign.desconto}%`
      : '—';

  const periodLabel =
    campaign?.periodo ||
    [campaign?.dataInicio, campaign?.dataFim].filter(Boolean).join(' – ') ||
    '—';

  const segmentKeys = {
    Todos: 'allSegments',
    Novo: 'segmentNew',
    Recorrente: 'segmentRecurring',
    Ocasional: 'segmentOccasional',
    'Em risco': 'segmentAtRisk',
  };

  const segment = campaign?.segmentoAlvo || 'Todos';
  const segmentLabel = segmentKeys[segment]
    ? t(segmentKeys[segment])
    : segment;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.titleCol}>
          <Text style={styles.name}>
            {campaign?.nome || t('campaignWithoutName')}
          </Text>

          <Text style={styles.meta}>
            {t('channel')}:{' '}
            <Text style={styles.metaStrong}>{campaign?.canal || '—'}</Text>
            {'  •  '}
            {t('discount')}:{' '}
            <Text style={styles.metaStrong}>{discountLabel}</Text>
          </Text>

          <Text style={styles.meta}>
            {t('period')}:{' '}
            <Text style={styles.metaStrong}>{periodLabel}</Text>
          </Text>

          <Text style={styles.meta}>
            {t('targetSegment')}:{' '}
            <Text style={styles.metaStrong}>{segmentLabel}</Text>
          </Text>
        </View>

        <View style={styles.actionsCol}>
          {onEdit ? (
            <TouchableOpacity
              style={styles.editBtn}
              onPress={() => onEdit(campaign)}>
              <Text style={styles.editBtnText}>{t('edit')}</Text>
            </TouchableOpacity>
          ) : null}

          {onDelete ? (
            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() => onDelete(campaign)}>
              <Text style={styles.deleteBtnText}>{t('delete')}</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      <View style={styles.footer}>
        <View>
          <Text style={styles.metricLabel}>{t('campaignResult')}</Text>
          <Text style={styles.metricValue}>{formattedTotal}</Text>
        </View>

        <Text style={styles.countText}>
          {salesCount}{' '}
          {salesCount === 1 ? t('purchaseSingular') : t('purchasePlural')}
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
  titleCol: {
    flex: 1,
    marginRight: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  meta: {
    fontSize: 13,
    color: '#4B5563',
    marginTop: 2,
  },
  metaStrong: {
    fontWeight: '600',
    color: '#111827',
  },
  actionsCol: {
    alignItems: 'flex-end',
  },
  editBtn: {
    backgroundColor: '#EFF6FF',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#BFDBFE',
    marginBottom: 6,
  },
  editBtnText: {
    color: '#1D4ED8',
    fontWeight: '600',
    fontSize: 13,
  },
  deleteBtn: {
    backgroundColor: '#FEF2F2',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  deleteBtnText: {
    color: '#DC2626',
    fontWeight: '600',
    fontSize: 13,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 10,
  },
  metricLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  metricValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#059669',
    marginTop: 2,
  },
  countText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
  },
});