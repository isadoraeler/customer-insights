
import React from 'react';
import {
  ActivityIndicator,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../i18n';
import { colors } from '../../theme/colors';

import { customersService } from '../../services/customersService';
import { purchasesService } from '../../services/purchasesService';
import { campaignsService } from '../../services/campaignsService';

import ComprasScreen from '../../screens/compras';
import AnaliseVendasScreen from '../../screens/analise_vendas';
import CampanhasScreen from '../../screens/campanhas';
import ClientesEmRiscoScreen from '../../screens/clientesEmRisco';

const Stack = createNativeStackNavigator();

function formatarDataParaTela(valor) {
  if (!valor) return '';

  let data;

  if (typeof valor.toDate === 'function') {
    data = valor.toDate();
  } else if (valor instanceof Date) {
    data = valor;
  } else if (/^\d{4}-\d{2}-\d{2}$/.test(String(valor))) {
    return String(valor);
  } else {
    data = new Date(valor);
  }

  if (Number.isNaN(data.getTime())) return '';

  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const dia = String(data.getDate()).padStart(2, '0');

  return `${ano}-${mes}-${dia}`;
}

function VoltarParaDashboard({ navigation, t }) {
  return (
    <TouchableOpacity
      onPress={() => navigation.getParent()?.navigate('Dashboard')}
      accessibilityRole="button"
      accessibilityLabel={t('dashboard')}
      style={{ paddingHorizontal: 8 }}>
      <Text style={{ fontSize: 26, color: '#111827' }}>‹</Text>
    </TouchableOpacity>
  );
}

export default function VendasStackNavigator({
  initialRouteName = 'Compras',
}) {
  const { t } = useLanguage();
  const { usuarioLogado } = useAuth();

  const [clientes, setClientes] = React.useState([]);
  const [compras, setCompras] = React.useState([]);
  const [campanhas, setCampanhas] = React.useState([]);
  const [carregando, setCarregando] = React.useState(true);
  const [erroCarregamento, setErroCarregamento] = React.useState(false);

  const uid = usuarioLogado?.id;

  useFocusEffect(
    React.useCallback(() => {
      let ativo = true;

      async function carregarDados() {
        if (!uid) {
          if (ativo) {
            setErroCarregamento(true);
            setCarregando(false);
          }
          return;
        }

        try {
          setCarregando(true);
          setErroCarregamento(false);

          const [clientesCarregados, comprasCarregadas, campanhasCarregadas] =
            await Promise.all([
              customersService.listar(uid),
              purchasesService.listar(uid),
              campaignsService.listar(uid),
            ]);

          if (ativo) {
            setClientes(clientesCarregados);
            setCompras(comprasCarregadas);
            setCampanhas(campanhasCarregadas);
          }
        } catch (erro) {
          console.log('Erro ao carregar dados de vendas:', erro);
          if (ativo) setErroCarregamento(true);
        } finally {
          if (ativo) setCarregando(false);
        }
      }

      carregarDados();

      return () => {
        ativo = false;
      };
    }, [uid])
  );

  const comprasParaTelas = compras.map((compra) => ({
    ...compra,
    data: formatarDataParaTela(compra.data || compra.dataCompra),
  }));

async function cadastrarCompra(compra) {
  if (!uid) {
    throw new Error('Usuário não autenticado.');
  }

  const id = await purchasesService.cadastrar(uid, compra);

  setCompras((atuais) => [
    { ...compra, id },
    ...atuais.filter((item) => item.id !== id),
  ]);

  try {
    const listaAtualizada = await purchasesService.listar(uid);
    setCompras(listaAtualizada);
  } catch (erro) {
    console.log('Compra salva; erro ao atualizar a lista:', erro);
  }
}
  async function cadastrarCampanha(campanha) {
    if (!uid) return;

    const id = await campaignsService.cadastrar(uid, campanha);

    setCampanhas((atuais) => [
      { ...campanha, id },
      ...atuais.filter((item) => item.id !== id),
    ]);
  }

  async function atualizarCampanha(campanha) {
    if (!uid || !campanha?.id) return;

    await campaignsService.atualizar(uid, campanha.id, campanha);

    setCampanhas((atuais) =>
      atuais.map((item) =>
        item.id === campanha.id ? { ...item, ...campanha } : item
      )
    );
  }

  async function excluirCampanha(campanhaId) {
    if (!uid) return;

    await campaignsService.excluir(uid, campanhaId);

    setCampanhas((atuais) =>
      atuais.filter((item) => item.id !== campanhaId)
    );
  }

  if (carregando) {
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

  if (erroCarregamento) {
    return (
      <View style={{ flex: 1, padding: 24, backgroundColor: colors.background }}>
        <Text style={{ color: colors.error }}>{t('purchasesLoadError')}</Text>
      </View>
    );
  }

  return (
    <Stack.Navigator initialRouteName={initialRouteName}>
      <Stack.Screen
        name="Compras"
        options={{ title: t('purchases') }}>
        {(props) => (
          <ComprasScreen
            {...props}
            purchases={comprasParaTelas}
            customers={clientes}
            onCreatePurchase={cadastrarCompra}
          />
        )}
      </Stack.Screen>

      <Stack.Screen
        name="Análise de vendas"
        options={{ title: t('salesAnalysis') }}>
        {(props) => (
          <AnaliseVendasScreen
            {...props}
            purchases={comprasParaTelas}
            campaigns={campanhas}
          />
        )}
      </Stack.Screen>

      <Stack.Screen
        name="Campanhas"
        options={({ navigation }) => ({
          title: t('campaigns'),
          headerLeft: () => (
            <VoltarParaDashboard navigation={navigation} t={t} />
          ),
        })}>
        {(props) => (
          <CampanhasScreen
            {...props}
            campaigns={campanhas}
            purchases={comprasParaTelas}
            onCreateCampaign={cadastrarCampanha}
            onUpdateCampaign={atualizarCampanha}
            onDeleteCampaign={excluirCampanha}
          />
        )}
      </Stack.Screen>

      <Stack.Screen
        name="Clientes em risco"
        options={({ navigation }) => ({
          title: t('atRiskCustomers'),
          headerLeft: () => (
            <VoltarParaDashboard navigation={navigation} t={t} />
          ),
        })}>
        {(props) => (
          <ClientesEmRiscoScreen
            {...props}
            customers={clientes}
            purchases={comprasParaTelas}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}