import React from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useFormik } from 'formik';

import { useAuth } from '../../../context/AuthContext';
import { useLanguage } from '../../../i18n';
import { usersService } from '../../../services/usersService';
import { colors } from '../../../theme/colors';
import styles from './styles';

export default function LoginScreen({ navigation }) {
  const { t } = useLanguage();
  const { setUsuarioLogado } = useAuth();

  const [mensagemRecuperacao, setMensagemRecuperacao] = React.useState('');
  const [erroRecuperacao, setErroRecuperacao] = React.useState(false);
  const [erroLogin, setErroLogin] = React.useState('');
  const [emailNaoConfirmado, setEmailNaoConfirmado] = React.useState(false);
  const [mensagemReenvio, setMensagemReenvio] = React.useState('');
  const [erroReenvio, setErroReenvio] = React.useState(false);
  const [mostrarSenha, setMostrarSenha] = React.useState(false);

  const formik = useFormik({
    initialValues: {
      email: '',
      senha: '',
    },

    validate: (values) => {
      const errors = {};
      const email = values.email.trim();

      if (!email) {
        errors.email = t('enterEmail');
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.email = t('invalidEmail');
      }

      if (!values.senha) {
        errors.senha = t('enterPassword');
      }

      return errors;
    },

    onSubmit: async (values) => {
      try {
        const usuario = await usersService.entrar(values.email, values.senha);

        setEmailNaoConfirmado(false);
        setErroLogin('');
        setUsuarioLogado(usuario);
        navigation.getParent()?.replace('Principal');
      } catch (erro) {
        if (erro.code === 'auth/email-not-verified') {
          setEmailNaoConfirmado(true);
          setErroLogin(t('emailNotVerified'));
        } else {
          setEmailNaoConfirmado(false);
          setErroLogin(t('invalidLogin'));
        }
      }
    },
  });

  async function recuperarSenha() {
    const email = formik.values.email.trim();

    if (!email) {
      setErroRecuperacao(true);
      setMensagemRecuperacao(t('enterEmailForReset'));
      return;
    }

    try {
      await usersService.redefinirSenha(email);
      setErroRecuperacao(false);
      setMensagemRecuperacao(t('resetEmailSent'));
    } catch (erro) {
      setErroRecuperacao(true);
      setMensagemRecuperacao(t('resetEmailError'));
    }
  }

  async function reenviarConfirmacao() {
    try {
      await usersService.reenviarConfirmacao(
        formik.values.email,
        formik.values.senha
      );
      setErroReenvio(false);
      setMensagemReenvio(t('verificationEmailSent'));
    } catch (erro) {
      setErroReenvio(true);
      setMensagemReenvio(t('verificationEmailError'));
    }
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled">
      <View style={styles.brand}>
        <Text style={styles.brandName}>Customer Insights</Text>
        <Text style={styles.brandTagline}>{t('appTagline')}</Text>
      </View>

      <View style={styles.heading}>
        <Text style={styles.eyebrow}>{t('welcomeBack')}</Text>
        <Text style={styles.title}>{t('login')}</Text>
        <Text style={styles.description}>{t('loginDescription')}</Text>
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
          onChangeText={formik.handleChange('email')}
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
            onChangeText={formik.handleChange('senha')}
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

      {erroLogin !== '' ? (
        <Text style={styles.error}>{erroLogin}</Text>
      ) : null}

      {emailNaoConfirmado ? (
        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={reenviarConfirmacao}>
          <Text style={styles.secondaryButtonText}>
            {t('resendVerification')}
          </Text>
        </TouchableOpacity>
      ) : null}

      {mensagemReenvio !== '' ? (
        <Text
          style={[
            styles.feedback,
            { color: erroReenvio ? colors.error : colors.success },
          ]}>
          {mensagemReenvio}
        </Text>
      ) : null}

      <TouchableOpacity
        style={styles.forgotButton}
        onPress={recuperarSenha}>
        <Text style={styles.forgotText}>{t('forgotPassword')}</Text>
      </TouchableOpacity>

      {mensagemRecuperacao !== '' ? (
        <Text
          style={[
            styles.feedback,
            { color: erroRecuperacao ? colors.error : colors.success },
          ]}>
          {mensagemRecuperacao}
        </Text>
      ) : null}

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={() => formik.handleSubmit()}>
        <Text style={styles.primaryButtonText}>{t('login')} →</Text>
      </TouchableOpacity>

      <Text style={styles.noAccount}>{t('noAccount')}</Text>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => navigation.navigate('Cadastro')}>
        <Text style={styles.secondaryButtonText}>{t('createAccount')}</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.languageButton}
        onPress={() => navigation.navigate('Idioma')}>
        <Text style={styles.languageButtonText}>
          ◎  {t('chooseLanguage')}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}