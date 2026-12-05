import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { colors } from './theme/colors';
import AppCard from './components/Card';
import ScreenHeader from './components/ScreenHeader';

import { AuthProvider, useAuth } from './context/AuthContext';
import { LanguageProvider, useLanguage } from './i18n';
import AuthStackNavigator from './navigation/AuthStack';

import IdiomaScreen from './screens/auth/Idioma';
import DashboardScreen from './screens/auth/Dashboard';
import AppDrawer from './navigation/AppDrawer';

import ClientesStackNavigator from './navigation/stacks/ClientesStack';
import VendasStackNavigator from './navigation/stacks/VendasStack';

const RootStack = createNativeStackNavigator();

function TelaProvisoria({ route }) {
  const { t } = useLanguage();

  const titulos = {
    Dashboard: 'dashboard',
    'Lista de clientes': 'customerList',
    'Cadastro de cliente': 'customerForm',
    'Detalhe do cliente': 'customerDetail',
    'Clientes recorrentes': 'recurringCustomers',
    Compras: 'purchases',
    'Análise de vendas': 'salesAnalysis',
    Campanhas: 'campaigns',
    'Clientes em risco': 'atRiskCustomers',
  };

  const chaveTitulo = titulos[route.name];

  return (
    <View style={styles.container}>
      <ScreenHeader title={chaveTitulo ? t(chaveTitulo) : route.name} />
      <AppCard>
        <Text>{t('stubMessage')}</Text>
      </AppCard>
    </View>
  );
}

function ClientesNavegacao() {
  return <ClientesStackNavigator TelaProvisoria={TelaProvisoria} />;
}

function VendasNavegacao() {
  return <VendasStackNavigator initialRouteName="Compras" />;
}

function CampanhasNavegacao() {
  return <VendasStackNavigator initialRouteName="Campanhas" />;
}

function ClientesEmRiscoNavegacao() {
  return <VendasStackNavigator initialRouteName="Clientes em risco" />;
}

function MenuPrincipal() {
  return (
    <AppDrawer
      DashboardScreen={DashboardScreen}
      ClientesNavegacao={ClientesNavegacao}
      VendasNavegacao={VendasNavegacao}
      CampanhasNavegacao={CampanhasNavegacao}
      ClientesEmRiscoNavegacao={ClientesEmRiscoNavegacao}
      IdiomaScreen={IdiomaScreen}
    />
  );
}

function NavegacaoRaiz() {
  const { usuarioLogado, carregandoAuth } = useAuth();

  if (carregandoAuth) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: colors.background,
        }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <RootStack.Navigator
        initialRouteName={usuarioLogado ? 'Principal' : 'Auth'}>
        <RootStack.Screen
          name="Auth"
          component={AuthStackNavigator}
          options={{ headerShown: false }}
        />
        <RootStack.Screen
          name="Principal"
          component={MenuPrincipal}
          options={{ headerShown: false }}
        />
      </RootStack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <NavegacaoRaiz />
      </AuthProvider>
    </LanguageProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: colors.background,
  },
});
