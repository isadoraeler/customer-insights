import React from 'react';
import { Text, TextInput, View } from 'react-native';
import { useFormik } from 'formik';

import AppButton from '../../../../components/Button';
import { useLanguage } from '../../../../i18n';
import { colors } from '../../../../theme/colors';
import { mascaraData, parseData } from '../../../../utils/formatters';
import styles from './styles';

export default function CustomerForm({
  valoresIniciais,
  rotuloBotao,
  onSubmit,
  mensagemErro,
  mensagemSucesso,
  aoEditarCampo,
}) {
  const { t } = useLanguage();

  const formik = useFormik({
    initialValues: valoresIniciais,
    enableReinitialize: true,

    validate: (values) => {
      const errors = {};

      if (!values.nome.trim()) {
        errors.nome = t('enterName');
      }

      if (!values.email.trim()) {
        errors.email = t('enterEmail');
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
        errors.email = t('invalidCustomerEmail');
      }

      const digitosTelefone = values.telefone.replace(/\D/g, '');

      if (!values.telefone.trim()) {
        errors.telefone = t('enterPhone');
      } else if (digitosTelefone.length < 10 || digitosTelefone.length > 11) {
        errors.telefone = t('invalidCustomerPhone');
      }

      if (!values.cidade.trim()) {
        errors.cidade = t('enterCity');
      }

      const data = parseData(values.criadoEm);
      const fimDeHoje = new Date();
      fimDeHoje.setHours(23, 59, 59, 999);

      if (!data) {
        errors.criadoEm = t('invalidDate');
      } else if (data.getTime() > fimDeHoje.getTime()) {
        errors.criadoEm = t('futureDate');
      }

      return errors;
    },

    onSubmit: async (values) => {
      await onSubmit({ ...values, criadoEm: parseData(values.criadoEm) });
    },
  });

  function alterar(campo, texto) {
    if (aoEditarCampo) aoEditarCampo();
    formik.setFieldValue(campo, campo === 'criadoEm' ? mascaraData(texto) : texto);
  }

  const campos = [
    { campo: 'nome', rotulo: t('name'), autoCapitalize: 'words' },
    {
      campo: 'email',
      rotulo: t('email'),
      keyboardType: 'email-address',
      autoCapitalize: 'none',
    },
    { campo: 'telefone', rotulo: t('phone'), keyboardType: 'phone-pad' },
    { campo: 'cidade', rotulo: t('city'), autoCapitalize: 'words' },
    {
      campo: 'criadoEm',
      rotulo: t('registrationDate'),
      keyboardType: 'number-pad',
      placeholder: t('datePlaceholder'),
    },
  ];

  return (
    <View>
      {campos.map((item) => (
        <View key={item.campo} style={styles.field}>
          <Text style={styles.label}>{item.rotulo}</Text>
          <TextInput
            style={[
              styles.input,
              formik.touched[item.campo] && formik.errors[item.campo]
                ? styles.inputError
                : null,
            ]}
            placeholder={item.placeholder}
            placeholderTextColor={colors.secondaryText}
            keyboardType={item.keyboardType}
            autoCapitalize={item.autoCapitalize}
            autoCorrect={false}
            value={formik.values[item.campo]}
            onChangeText={(texto) => alterar(item.campo, texto)}
            onBlur={formik.handleBlur(item.campo)}
          />
          {formik.touched[item.campo] && formik.errors[item.campo] ? (
            <Text style={styles.error}>{formik.errors[item.campo]}</Text>
          ) : null}
        </View>
      ))}

      {mensagemErro ? <Text style={styles.feedbackError}>{mensagemErro}</Text> : null}
      {mensagemSucesso ? (
        <Text style={styles.feedbackSuccess}>{mensagemSucesso}</Text>
      ) : null}

      <AppButton
        title={formik.isSubmitting ? '...' : rotuloBotao}
        onPress={() => {
          if (!formik.isSubmitting) formik.handleSubmit();
        }}
      />
    </View>
  );
}