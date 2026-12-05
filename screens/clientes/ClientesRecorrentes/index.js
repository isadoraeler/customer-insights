import React from 'react';
import {
  ActivityIndicator,
  FlatList,
  Text,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import AppButton from '../../../components/Button';
import EmptyState from '../../../components/EmptyState';
import FilterPicker from '../../../components/FilterPicker';
import { useCustomers } from '../../../context/CustomersContext';
import { useLanguage } from '../../../i18n';
import { colors } from '../../../theme/colors';
import { converterData } from '../../../utils/formatters';
import { getSegment } from '../../../utils/segmentation';
import CustomerForm from '../components/CustomerForm';
import CustomerCard from '../components/CustomerCard';
import styles from './styles';

const DIA_EM_MS = 24 * 60 * 60 * 1000;

export default function ClientesRecorrentesScreen({ navigation }) {
  const { t } = useLanguage();
  const { clientes, compras, carregando, erro, recarregar } = useCustomers();

  const [ordem, setOrdem] = React.useState('gasto');
  const [periodo, setPeriodo] = React.useState(90);

  useFocusEffect(
    React.useCallback(() => {
      recarregar();
    }, [recarregar])
  );

  // Só clientes do segmento Recorrente; gasto e frequência contam dentro do período escolhido.
  const lista = React.useMemo(() => {
    const limite = Date.now() - periodo * DIA_EM_MS;

    return clientes
      .filter((cliente) => getSegment(cliente, compras) === 'Recorrente')
      .map((cliente) => {
        const doPeriodo = compras.filter((compra) => {
          if (compra.clienteId !== cliente.id) return false;

          const data = converterData(compra.dataCompra);
          return data && data.getTime() >= limite;
        });

        return {
          cliente,
          quantidadeCompras: doPeriodo.length,
          totalGasto: doPeriodo.reduce(
            (soma, compra) => soma + (Number(compra.valor) || 0),
            0
          ),
        };
      })
      .filter((item) => item.quantidadeCompras > 0)
      .sort((a, b) =>
        ordem === 'gasto'
          ? b.totalGasto - a.totalGasto
          : b.quantidadeCompras - a.quantidadeCompras ||
            b.totalGasto - a.totalGasto
      );
  }, [clientes, compras, ordem, periodo]);

  const opcoesOrdem = [
    { label: t('sortBySpent'), value: 'gasto' },
    { label: t('sortByFrequency'), value: 'frequencia' },
  ];

  const opcoesPeriodo = [
    { label: t('last30Days'), value: 30 },
    { label: t('last60Days'), value: 60 },
    { label: t('last90Days'), value: 90 },
  ];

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
        data={lista}
        keyExtractor={(item) => item.cliente.id}
        contentContainerStyle={styles.lista}
        refreshing={carregando}
        onRefresh={recarregar}
        ListEmptyComponent={
          <EmptyState title={t('emptyTitle')} message={t('emptyMessage')} />
        }
        renderItem={({ item }) => (
          <CustomerCard
            cliente={item.cliente}
            segmento="Recorrente"
            totalGasto={item.totalGasto}
            quantidadeCompras={item.quantidadeCompras}
            onPress={() =>
              navigation.navigate('Detalhe do cliente', {
                clienteId: item.cliente.id,
              })
            }
          />
        )}
      />
    );
  }

  return (
    <View style={styles.screen}>
      <View style={styles.filtros}>
        <View style={styles.coluna}>
          <Text style={styles.rotulo}>{t('sortBy')}</Text>
          <FilterPicker
            selectedValue={ordem}
            onValueChange={setOrdem}
            items={opcoesOrdem}
          />
        </View>

        <View style={styles.coluna}>
          <Text style={styles.rotulo}>{t('period')}</Text>
          <FilterPicker
            selectedValue={periodo}
            onValueChange={(valor) => setPeriodo(Number(valor))}
            items={opcoesPeriodo}
          />
        </View>
      </View>

      {renderConteudo()}
    </View>
  );
}