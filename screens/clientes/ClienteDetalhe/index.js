import React from 'react';
import {
  ActivityIndicator,
  Modal,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import AppButton from '../../../components/Button';
import AppCard from '../../../components/Card';
import EmptyState from '../../../components/EmptyState';
import SegmentBadge from '../../../components/SegmentBadge';
import { useAuth } from '../../../context/AuthContext';
import { useCustomers } from '../../../context/CustomersContext';
import { useLanguage } from '../../../i18n';
import { customersService } from '../../../services/customersService';
import { colors } from '../../../theme/colors';
import {
  converterData,
  formatarData,
  formatarMoeda,
} from '../../../utils/formatters';
import { getSegment } from '../../../utils/segmentation';
import CustomerStats from '../components/CustomerStats';
import styles from './styles';

export default function ClienteDetalheScreen({ navigation, route }) {
  const { clienteId } = route.params || {};

  const { t, language } = useLanguage();
  const { usuarioLogado } = useAuth();
  const { clientes, compras, carregando, erro, recarregar } = useCustomers();

  const [confirmando, setConfirmando] = React.useState(false);
  const [excluindo, setExcluindo] = React.useState(false);
  const [erroExcluir, setErroExcluir] = React.useState('');

  // Recarrega ao voltar da edição para mostrar os dados atualizados.
  useFocusEffect(
    React.useCallback(() => {
      recarregar();
    }, [recarregar])
  );

  const cliente = clientes.find((item) => item.id === clienteId);

  const comprasDoCliente = React.useMemo(
    () =>
      compras
        .filter((compra) => compra.clienteId === clienteId)
        .sort(
          (a, b) =>
            (converterData(b.dataCompra)?.getTime() || 0) -
            (converterData(a.dataCompra)?.getTime() || 0)
        ),
    [compras, clienteId]
  );

  async function excluir() {
    try {
      setExcluindo(true);
      setErroExcluir('');

      await customersService.excluir(usuarioLogado.id, clienteId);

      setConfirmando(false);
      navigation.goBack();
    } catch (e) {
      console.log('Erro ao excluir cliente:', e);
      setErroExcluir(t('deleteCustomerError'));
    } finally {
      setExcluindo(false);
    }
  }

  if (carregando && !cliente) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.mensagem}>{t('loadingCustomers')}</Text>
      </View>
    );
  }

  if (erro && !cliente) {
    return (
      <View style={styles.centro}>
        <Text style={styles.erro}>{t('customersLoadError')}</Text>
        <AppButton title={t('tryAgain')} onPress={recarregar} secondary />
      </View>
    );
  }

  if (!cliente) {
    return (
      <View style={styles.centro}>
        <EmptyState
          title={t('customerNotFound')}
          message={t('emptyMessage')}
        />
      </View>
    );
  }

  const totalGasto = comprasDoCliente.reduce(
    (soma, compra) => soma + (Number(compra.valor) || 0),
    0
  );

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <AppCard>
        <View style={styles.topRow}>
          <Text style={styles.nome}>{cliente.nome}</Text>
          <SegmentBadge segmento={getSegment(cliente, compras)} />
        </View>

        <Text style={styles.dado}>{cliente.email}</Text>
        {cliente.telefone ? (
          <Text style={styles.dado}>{cliente.telefone}</Text>
        ) : null}
        {cliente.cidade ? <Text style={styles.dado}>{cliente.cidade}</Text> : null}
        <Text style={styles.dadoSecundario}>
          {t('registeredOn')} {formatarData(cliente.criadoEm)}
        </Text>

        <CustomerStats
          totalGasto={totalGasto}
          quantidadeCompras={comprasDoCliente.length}
          ultimaCompra={comprasDoCliente[0]?.dataCompra}
        />
      </AppCard>

      <Text style={styles.secao}>{t('purchaseHistory')}</Text>

      {comprasDoCliente.length === 0 ? (
        <EmptyState title={t('noPurchases')} message="" />
      ) : (
        comprasDoCliente.map((compra) => (
          <AppCard key={compra.id} style={styles.compra}>
            <View style={styles.compraLinha}>
              <Text style={styles.compraCategoria}>{compra.categoria}</Text>
              <Text style={styles.compraValor}>
                {formatarMoeda(compra.valor, language)}
              </Text>
            </View>
            <Text style={styles.compraData}>
              {formatarData(compra.dataCompra)}
            </Text>
          </AppCard>
        ))
      )}

      <AppButton
        title={t('editCustomer')}
        secondary
        onPress={() =>
          navigation.navigate('Cadastro de cliente', { clienteId })
        }
      />

      <TouchableOpacity
        style={styles.botaoExcluir}
        onPress={() => {
          setErroExcluir('');
          setConfirmando(true);
        }}
        accessibilityRole="button">
        <Text style={styles.botaoExcluirTexto}>{t('deleteCustomer')}</Text>
      </TouchableOpacity>

      <Modal
        visible={confirmando}
        transparent
        animationType="fade"
        onRequestClose={() => setConfirmando(false)}>
        <View style={styles.modalFundo}>
          <View style={styles.modalCaixa}>
            <Text style={styles.modalTitulo}>{t('confirmDelete')}</Text>
            <Text style={styles.modalMensagem}>{t('confirmDeleteMessage')}</Text>

            {erroExcluir ? (
              <Text style={styles.erro}>{erroExcluir}</Text>
            ) : null}

            <AppButton
              title={t('cancel')}
              secondary
              onPress={() => setConfirmando(false)}
            />
            <TouchableOpacity
              style={styles.botaoExcluirModal}
              onPress={excluir}
              disabled={excluindo}
              accessibilityRole="button">
              <Text style={styles.botaoExcluirModalTexto}>
                {excluindo ? '...' : t('deleteCustomer')}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}