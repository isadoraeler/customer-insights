import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useLanguage } from '../../i18n';
import { CustomersProvider } from '../../context/CustomersContext';
import ClientesLista from '../../screens/clientes/ClientesLista';
import ClienteForm from '../../screens/clientes/ClienteForm';
import ClienteDetalhe from '../../screens/clientes/ClienteDetalhe';
import ClientesRecorrentes from '../../screens/clientes/ClientesRecorrentes';

const Stack = createNativeStackNavigator();

export default function ClientesStackNavigator() {
  const { t } = useLanguage();

  return (
    <CustomersProvider>
      <Stack.Navigator>
        <Stack.Screen
          name="Lista de clientes"
          component={ClientesLista}
          options={{ title: t('customerList') }}
        />
        <Stack.Screen
          name="Cadastro de cliente"
          component={ClienteForm}
          options={{ title: t('customerForm') }}
        />
        <Stack.Screen
          name="Detalhe do cliente"
          component={ClienteDetalhe}
          options={{ title: t('customerDetail') }}
        />
        <Stack.Screen
          name="Clientes recorrentes"
          component={ClientesRecorrentes}
          options={{ title: t('recurringCustomers') }}
        />
      </Stack.Navigator>
    </CustomersProvider>
  );
}