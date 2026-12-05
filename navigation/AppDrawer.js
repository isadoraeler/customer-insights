import React from 'react';
import { Text, View } from 'react-native';
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItemList,
  DrawerItem,
} from '@react-navigation/drawer';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n';
import { usersService } from '../services/usersService';

const Drawer = createDrawerNavigator();

function CustomDrawerContent(props) {
  const { usuarioLogado, setUsuarioLogado } = useAuth();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();

  async function sair() {
    try {
      await usersService.sair();
      setUsuarioLogado(null);
      props.navigation.getParent()?.replace('Auth');
    } catch (erro) {
      console.log('Não foi possível encerrar a sessão.', erro);
    }
  }

  return (
    <View style={{ flex: 1 }}>
      <DrawerContentScrollView {...props}>
        <View style={{ padding: 20 }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold' }}>
            Customer Insights
          </Text>
          <Text>{usuarioLogado?.nome}</Text>
        </View>

        <DrawerItemList {...props} />
      </DrawerContentScrollView>

      <View
        style={{
          paddingTop: 8,
          paddingBottom: Math.max(insets.bottom, 12),
        }}>
        <DrawerItem label={t('logout')} onPress={sair} />
      </View>
    </View>
  );
}

export default function AppDrawer({
  DashboardScreen,
  ClientesNavegacao,
  VendasNavegacao,
  CampanhasNavegacao,
  ClientesEmRiscoNavegacao,
  IdiomaScreen,
}) {
  const { t } = useLanguage();

  return (
    <Drawer.Navigator
      initialRouteName="Dashboard"
      drawerContent={(props) => <CustomDrawerContent {...props} />}>
      <Drawer.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{ title: t('dashboard'), drawerLabel: t('dashboard') }}
      />

      <Drawer.Screen
        name="Clientes"
        component={ClientesNavegacao}
        options={{ title: t('customers'), drawerLabel: t('customers') }}
      />

      <Drawer.Screen
        name="Vendas e campanhas"
        component={VendasNavegacao}
        options={{ title: t('sales'), drawerLabel: t('sales') }}
      />

      <Drawer.Screen
        name="Campanhas"
        component={CampanhasNavegacao}
        options={{ title: t('campaigns'), drawerLabel: t('campaigns') }}
      />

      <Drawer.Screen
        name="Clientes em risco"
        component={ClientesEmRiscoNavegacao}
        options={{
          title: t('atRiskCustomers'),
          drawerLabel: t('atRiskCustomers'),
        }}
      />

      <Drawer.Screen
        name="Idioma"
        component={IdiomaScreen}
        options={{ title: t('language'), drawerLabel: t('language') }}
      />
    </Drawer.Navigator>
  );
}