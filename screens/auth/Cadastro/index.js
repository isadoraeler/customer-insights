import React from 'react';
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useFormik } from 'formik';

import { useLanguage } from '../../../i18n';
import { usersService } from '../../../services/usersService';
import { colors } from '../../../theme/colors';
import styles from './styles';

export default function CadastroScreen({ navigation }) {
  const { t, language } = useLanguage();

  const [erroCadastro, setErroCadastro] = React.useState('');
  const [cadastroConcluido, setCadastroConcluido] = React.useState(false);
  const [mostrarSenha, setMostrarSenha] = React.useState(false);
  const [mostrarConfirmacao, setMostrarConfirmacao] = React.useState(false);

  React.useEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, [navigation]);

  const formik = useFormik({
    initialValues: {
      nome: '',
      email: '',
      senha: '',
      confirmarSenha: '',
    },

    validate: (values) => {
      const errors = {};

      if (!values.nome.trim()) {
        errors.nome = t('enterName');
      }

      if (!values.email.trim()) {
        errors.email = t('enterEmail');
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
        errors.email = t('invalidEmail');
      }

      if (!values.senha) {
        errors.senha = t('enterPassword');
      } else if (values.senha.length < 6) {
        errors.senha = t('shortPassword');
      }

      if (!values.confirmarSenha) {
        errors.confirmarSenha = t('confirmYourPassword');
      } else if (values.confirmarSenha !== values.senha) {
        errors.confirmarSenha = t('passwordMismatch');
      }

      return errors;
    },

    onSubmit: async (values) => {
      try {
        await usersService.cadastrar({
          nome: values.nome.trim(),
          email: values.email.trim().toLowerCase(),
          senha: values.senha,
          idioma: language,
        });

        setErroCadastro('');
        setCadastroConcluido(true);
        formik.resetForm();
      } catch (erro) {
        if (erro.code === 'auth/email-already-in-use') {
          setErroCadastro(t('emailAlreadyRegistered'));
        } else if (erro.code === 'auth/weak-password') {
          setErroCadastro(t('shortPassword'));
        } else {
          setErroCadastro(t('registrationError'));
        }
      }
    },
  });

  function atualizarCampo(campo, texto) {
    setErroCadastro('');
    setCadastroConcluido(false);
    formik.handleChange(campo)(texto);
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled">
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}>
        <Text style={styles.backButtonText}>‹  {t('login')}</Text>
      </TouchableOpacity>

      <View style={styles.heading}>
        <Text style={styles.eyebrow}>{t('signupEyebrow')}</Text>
        <Text style={styles.title}>{t('signupTitle')}</Text>
        <Text style={styles.description}>{t('signupDescription')}</Text>
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>{t('name')}</Text>
        <TextInput
          style={styles.input}
          placeholder={t('namePlaceholder')}
          placeholderTextColor={colors.secondaryText}
          autoCapitalize="words"
          value={formik.values.nome}
          onChangeText={(texto) => atualizarCampo('nome', texto)}
          onBlur={formik.handleBlur('nome')}
        />
        {formik.touched.nome && formik.errors.nome ? (
          <Text style={styles.error}>{formik.errors.nome}</Text>
        ) : null}
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>{t('email')}</Text>
        <TextInput
          style={styles.input}
          placeholder={t('emailPlaceholder')}
          placeholderTextColor={colors.secondaryText}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          value={formik.values.email}
          onChangeText={(texto) => atualizarCampo('email', texto)}
          onBlur={formik.handleBlur('email')}
        />
        {formik.touched.email && formik.errors.email ? (
          <Text style={styles.error}>{formik.errors.email}</Text>
        ) : null}
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>{t('password')}</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.passwordInput}
            placeholder={t('passwordPlaceholder')}
            placeholderTextColor={colors.secondaryText}
            secureTextEntry={!mostrarSenha}
            value={formik.values.senha}
            onChangeText={(texto) => atualizarCampo('senha', texto)}
            onBlur={formik.handleBlur('senha')}
          />
          <TouchableOpacity
            onPress={() => setMostrarSenha((visivel) => !visivel)}
            accessibilityRole="button"
            accessibilityLabel={
              mostrarSenha ? t('hidePassword') : t('showPassword')
            }>
            <Text style={styles.passwordToggle}>
              {mostrarSenha ? t('hidePassword') : t('showPassword')}
            </Text>
          </TouchableOpacity>
        </View>
        {formik.touched.senha && formik.errors.senha ? (
          <Text style={styles.error}>{formik.errors.senha}</Text>
        ) : null}
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>{t('confirmPassword')}</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.passwordInput}
            placeholder={t('confirmPasswordPlaceholder')}
            placeholderTextColor={colors.secondaryText}
            secureTextEntry={!mostrarConfirmacao}
            value={formik.values.confirmarSenha}
            onChangeText={(texto) =>
              atualizarCampo('confirmarSenha', texto)
            }
            onBlur={formik.handleBlur('confirmarSenha')}
          />
          <TouchableOpacity
            onPress={() => setMostrarConfirmacao((visivel) => !visivel)}
            accessibilityRole="button"
            accessibilityLabel={
              mostrarConfirmacao ? t('hidePassword') : t('showPassword')
            }>
            <Text style={styles.passwordToggle}>
              {mostrarConfirmacao ? t('hidePassword') : t('showPassword')}
            </Text>
          </TouchableOpacity>
        </View>
        {formik.touched.confirmarSenha && formik.errors.confirmarSenha ? (
          <Text style={styles.error}>{formik.errors.confirmarSenha}</Text>
        ) : null}
      </View>

      {erroCadastro !== '' ? (
        <Text style={styles.error}>{erroCadastro}</Text>
      ) : null}

      {cadastroConcluido ? (
        <Text style={styles.success}>{t('success')}</Text>
      ) : null}

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={() => formik.handleSubmit()}>
        <Text style={styles.primaryButtonText}>{t('register')}</Text>
      </TouchableOpacity>

      <View style={styles.loginRow}>
        <Text style={styles.loginHint}>{t('alreadyHaveAccount')} </Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.loginLink}>{t('login')}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}