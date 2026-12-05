import React from 'react';
import { Text, View } from 'react-native';
import { useLanguage } from '../../i18n';
import { colors } from '../../theme/colors';
import styles from './styles';

export default function SegmentBadge({ segmento }) {
  const { t } = useLanguage();

  const segmentos = {
    Novo: {
      chave: 'segmentNew',
      fundo: colors.primary,
      texto: colors.surface,
    },
    Recorrente: {
      chave: 'segmentRecurring',
      fundo: colors.secondary,
      texto: '#064E3B',
    },
    Ocasional: {
      chave: 'segmentOccasional',
      fundo: '#E5E7EB',
      texto: colors.secondaryText,
    },
    'Em risco': {
      chave: 'segmentAtRisk',
      fundo: colors.warning,
      texto: colors.text,
    },
  };

  const estilo = segmentos[segmento];

  if (!estilo) return null;

  return (
    <View style={[styles.badge, { backgroundColor: estilo.fundo }]}>
      <Text style={[styles.text, { color: estilo.texto }]}>
        {t(estilo.chave)}
      </Text>
    </View>
  );
}