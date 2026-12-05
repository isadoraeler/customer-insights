import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

import AppCard from '../../../../components/Card';
import SegmentBadge from '../../../../components/SegmentBadge';
import { useLanguage } from '../../../../i18n';
import { formatarMoeda } from '../../../../utils/formatters';
import styles from './styles';

export default function CustomerCard({
  cliente,
  segmento,
  totalGasto,
  quantidadeCompras,
  onPress,
}) {
  const { t, language } = useLanguage();

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      accessibilityRole="button">
      <AppCard>
        <View style={styles.topRow}>
          <View style={styles.info}>
            <Text style={styles.nome} numberOfLines={1}>
              {cliente.nome}
            </Text>
            <Text style={styles.detalhe} numberOfLines={1}>
              {cliente.email}
            </Text>
            {cliente.telefone ? (
              <Text style={styles.detalhe} numberOfLines={1}>
                {cliente.telefone}
              </Text>
            ) : null}
          </View>

          <SegmentBadge segmento={segmento} />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            {quantidadeCompras} {t('purchaseCount')}
          </Text>
          <Text style={styles.total}>{formatarMoeda(totalGasto, language)}</Text>
        </View>
      </AppCard>
    </TouchableOpacity>
  );
}