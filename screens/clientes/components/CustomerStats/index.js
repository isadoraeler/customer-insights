import React from 'react';
import { Text, View } from 'react-native';

import { useLanguage } from '../../../../i18n';
import { formatarData, formatarMoeda } from '../../../../utils/formatters';
import styles from './styles';

function Indicador({ titulo, valor }) {
  return (
    <View style={styles.item}>
      <Text style={styles.valor} numberOfLines={1} adjustsFontSizeToFit>
        {valor}
      </Text>
      <Text style={styles.titulo}>{titulo}</Text>
    </View>
  );
}

export default function CustomerStats({
  totalGasto,
  quantidadeCompras,
  ultimaCompra,
}) {
  const { t, language } = useLanguage();

  const media = quantidadeCompras ? totalGasto / quantidadeCompras : 0;

  return (
    <View>
      <View style={styles.linha}>
        <Indicador
          titulo={t('totalSpent')}
          valor={formatarMoeda(totalGasto, language)}
        />
        <Indicador titulo={t('purchaseCount')} valor={String(quantidadeCompras)} />
      </View>

      <View style={styles.linha}>
        <Indicador
          titulo={t('lastPurchase')}
          valor={ultimaCompra ? formatarData(ultimaCompra) : '-'}
        />
        <Indicador
          titulo={t('averagePerPurchase')}
          valor={formatarMoeda(media, language)}
        />
      </View>
    </View>
  );
}