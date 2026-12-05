import React from 'react';
import {
  ActivityIndicator,
  FlatList,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import AppButton from '../../../components/Button';
import EmptyState from '../../../components/EmptyState';
import FilterPicker from '../../../components/FilterPicker';
import { useCustomers } from '../../../context/CustomersContext';
import { useLanguage } from '../../../i18n';
import { colors } from '../../../theme/colors';
import { getSegment } from '../../../utils/segmentation';
import CustomerCard from '../components/CustomerCard';
import styles from './styles';

function normalizar(texto) {
  return String(texto || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export default function ClientesListaScreen({ navigation }) {
  const { t } = useLanguage();
  const { clientes, compras, carregando, erro, recarregar } = useCustomers();

  const [busca, setBusca] = React.useState('');
  const [segmentoFiltro, setSegmentoFiltro] = React.useState('todos');

  // Recarrega sempre que a tela ganha foco (ex.: depois de salvar ou excluir).
  useFocusEffect(
    React.useCallback(() => {
      recarregar();
    }, [recarregar])
  );

  // Segmento, total gasto e quantidade de compras de cada cliente.
  const resumos = React.useMemo(() => {
    const mapa = {};

    clientes.forEach((cliente) => {
      const doCliente = compras.filter((c) => c.clienteId === cliente.id);

      mapa[cliente.id] = {
        segmento: getSegment(cliente, compras),
        quantidadeCompras: doCliente.length,
        totalGasto: doCliente.reduce(
          (soma, c) => soma + (Number(c.valor) || 0),
          0
        ),
      };
    });

    return mapa;
  }, [clientes, compras]);

  // Busca e segmento filtram a lista exibida.
  const clientesFiltrados = React.useMemo(() => {
    const termo = normalizar(busca.trim());

    return clientes
      .filter((cliente) => {
        if (
          segmentoFiltro !== 'todos' &&
          resumos[cliente.id]?.segmento !== segmentoFiltro
        ) {
          return false;
        }

        if (!termo) return true;

        return [cliente.nome, cliente.email, cliente.telefone].some((campo) =>
          normalizar(campo).includes(termo)
        );
      })
      .sort((a, b) => String(a.nome).localeCompare(String(b.nome)));
  }, [clientes, resumos, busca, segmentoFiltro]);

  const opcoesSegmento = [
    { label: t('allSegments'), value: 'todos' },
    { label: t('segmentNew'), value: 'Novo' },
    { label: t('segmentRecurring'), value: 'Recorrente' },
    { label: t('segmentOccasional'), value: 'Ocasional' },
    { label: t('segmentAtRisk'), value: 'Em risco' },
  ];

  function renderCliente({ item }) {
    const resumo = resumos[item.id] || {};

    return (
      <CustomerCard
        cliente={item}
        segmento={resumo.segmento}
        totalGasto={resumo.totalGasto || 0}
        quantidadeCompras={resumo.quantidadeCompras || 0}
        onPress={() =>
          navigation.navigate('Detalhe do cliente', { clienteId: item.id })
        }
      />
    );
  }

  function renderConteudo() {
    if (carregando && clientes.length === 0) {
      return (
        <View style={styles.centro}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.mensagem}>{t('loadingCustomers')}</Text>
        </View>
      );
    }

    if (erro) {
      return (
        <View style={styles.centro}>
          <Text style={styles.erro}>{t('customersLoadError')}</Text>
          <AppButton title={t('tryAgain')} onPress={recarregar} secondary />
        </View>
      );
    }

    return (
      <FlatList
        data={clientesFiltrados}
        keyExtractor={(item) => item.id}
        renderItem={renderCliente}
        contentContainerStyle={styles.lista}
        keyboardShouldPersistTaps="handled"
        refreshing={carregando}
        onRefresh={recarregar}
        ListEmptyComponent={
          <EmptyState
            title={t('emptyTitle')}
            message={t('emptyMessage')}
          />
        }
      />
    );
  }

  return (
    <View style={styles.screen}>
      <View style={styles.filtros}>
        <TextInput
          style={styles.busca}
          placeholder={t('searchCustomers')}
          placeholderTextColor={colors.secondaryText}
          value={busca}
          onChangeText={setBusca}
          autoCapitalize="none"
          autoCorrect={false}
        />

        <FilterPicker
          selectedValue={segmentoFiltro}
          onValueChange={setSegmentoFiltro}
          items={opcoesSegmento}
        />

        <AppButton
          title={t('newCustomer')}
          onPress={() => navigation.navigate('Cadastro de cliente')}
        />
        <AppButton
          title={t('recurringCustomers')}
          secondary
          onPress={() => navigation.navigate('Clientes recorrentes')}
        />
      </View>

      {renderConteudo()}
    </View>
  );
}