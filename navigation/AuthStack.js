import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useLanguage } from '../i18n';
import LoginScreen from '../screens/auth/Login';
import CadastroScreen from '../screens/auth/Cadastro';
import IdiomaScreen from '../screens/auth/Idioma';

const AuthStack = createNativeStackNavigator();

export default function AuthStackNavigator() {
  const { t } = useLanguage();

  return (
    <AuthStack.Navigator>
      <AuthStack.Screen
        name="Login"
        component={LoginScreen}
        options={{ headerShown: false }}
      />

      <AuthStack.Screen
        name="Cadastro"
        component={CadastroScreen}
        options={{ title: t('signupTitle') }}
      />

      <AuthStack.Screen
        name="Idioma"
        component={IdiomaScreen}
        options={{ title: t('chooseLanguage') }}
      />
    </AuthStack.Navigator>
  );
}