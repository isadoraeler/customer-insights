import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

import { useLanguage } from '../../../i18n';
import { colors } from '../../../theme/colors';
import styles from './styles';

export default function IdiomaScreen({ navigation }) {
  const { language, setLanguage, t } = useLanguage();
  const [idiomaSelecionado, setIdiomaSelecionado] = React.useState(language);

  React.useEffect(() => {
    setIdiomaSelecionado(language);
  }, [language]);

  React.useEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, [navigation]);

  const idiomas = [
    {
      codigo: 'pt',
      nome: 'Português',
      descricao: t('languageBrazil'),
    },
    {
      codigo: 'en',
      nome: 'English',
      descricao: t('languageEnglishLabel'),
    },
    {
      codigo: 'es',
      nome: 'Español',
      descricao: t('languageSpanishLabel'),
    },
  ];

  function voltar() {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('Dashboard');
    }
  }

  function confirmarIdioma() {
    setLanguage(idiomaSelecionado);
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}>
      <TouchableOpacity style={styles.backButton} onPress={voltar}>
        <Text style={styles.backButtonText}>‹  {t('back')}</Text>
      </TouchableOpacity>

      <View style={styles.heading}>
        <Text style={styles.eyebrow}>{t('languageEyebrow')}</Text>
        <Text style={styles.title}>{t('chooseLanguage')}</Text>
        <Text style={styles.description}>{t('languageDescription')}</Text>
      </View>

      <View style={styles.options}>
        {idiomas.map((item) => {
          const selecionado = idiomaSelecionado === item.codigo;

          return (
            <TouchableOpacity
              key={item.codigo}
              style={[
                styles.languageCard,
                selecionado && styles.languageCardSelected,
              ]}
              onPress={() => setIdiomaSelecionado(item.codigo)}
              accessibilityRole="radio"
              accessibilityState={{ selected: selecionado }}>
              <View style={styles.languageText}>
                <Text style={styles.languageName}>{item.nome}</Text>
                <Text style={styles.languageDescription}>
                  {item.descricao}
                </Text>
              </View>

              <View
                style={[
                  styles.radioOuter,
                  selecionado && styles.radioOuterSelected,
                ]}>
                {selecionado ? <View style={styles.radioInner} /> : null}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={styles.note}>{t('languagePreferenceNote')}</Text>

      <TouchableOpacity
        style={styles.confirmButton}
        onPress={confirmarIdioma}>
        <Text style={styles.confirmButtonText}>{t('confirmLanguage')}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}