import React from 'react';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';

import AppButton from '../../../components/Button';
import { useAuth } from '../../../context/AuthContext';
import { useLanguage } from '../../../i18n';
import { customersService } from '../../../services/customersService';
import { colors } from '../../../theme/colors';
import { formatarData } from '../../../utils/formatters';
import CustomerForm from '../components/CustomerForm';
import styles from './styles';

export default function ClienteFormScreen({ navigation, route }) {
  const clienteId = route.params?.clienteId;
  const editando = Boolean(clienteId);

  const { t, language } = useLanguage();
  const { usuarioLogado } = useAuth();

  const [cliente, setCliente] = React.useState(null);
  const [carregando, setCarregando] = React.useState(editando);
  const [erroCarregar, setErroCarregar] = React.useState(false);
  const [mensagemErro, setMensagemErro] = React.useState('');
  const [salvo, setSalvo] = React.useState(false);
  const temporizador = React.useRef(null);

  React.useEffect(() => {
    navigation.setOptions({
      title: editando ? t('editCustomer') : t('customerForm'),
    });
  }, [navigation, editando, t]);

  React.useEffect(() => {
    return () => {
      if (temporizador.current) clearTimeout(temporizador.current);
    };
  }, []);

  const carregarCliente = React.useCallback(async () => {
    if (!editando) return;

    try {
      setCarregando(true);
      setErroCarregar(false);

      const encontrado = await customersService.buscarPorId(
        usuarioLogado?.id,
        clienteId
      );

      if (!encontrado) {
        setErroCarregar(true);
      }

      setCliente(encontrado);
    } catch (erro) {
      console.log('Erro ao carregar cliente:', erro);
      setErroCarregar(true);
    } finally {
      setCarregando(false);
    }
  }, [editando, clienteId, usuarioLogado?.id]);

  React.useEffect(() => {
    carregarCliente();
  }, [carregarCliente]);

  const valoresIniciais = React.useMemo(() => {
    if (cliente) {
      const dataCadastro = formatarData(cliente.criadoEm);

      return {
        nome: cliente.nome || '',
        email: cliente.email || '',
        telefone: cliente.telefone || '',
        cidade: cliente.cidade || '',
        criadoEm: dataCadastro === '-' ? '' : dataCadastro,
      };
    }

    return {
      nome: '',
      email: '',
      telefone: '',
      cidade: '',
      criadoEm: formatarData(new Date()),
    };
  }, [cliente]);

  async function salvar(valores) {
    if (!usuarioLogado?.id) {
      setMensagemErro(t('loginAgainToSave'));
      return;
    }

    try {
      setMensagemErro('');

      if (editando) {
        await customersService.atualizar(usuarioLogado.id, clienteId, valores);
      } else {
        await customersService.cadastrar(usuarioLogado.id, valores);
      }

      setSalvo(true);
      temporizador.current = setTimeout(() => navigation.goBack(), 900);
    } catch (erro) {
      console.log('Erro ao salvar cliente:', erro);
      setMensagemErro(t('saveCustomerError'));
    }
  }

  if (carregando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (editando && erroCarregar) {
    return (
      <View style={styles.centro}>
        <Text style={styles.erro}>
          {cliente === null ? t('customerNotFound') : t('customersLoadError')}
        </Text>
        <AppButton title={t('tryAgain')} onPress={carregarCliente} secondary />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled">
      <CustomerForm
        valoresIniciais={valoresIniciais}
        rotuloBotao={editando ? t('saveChanges') : t('saveCustomer')}
        onSubmit={salvar}
        mensagemErro={mensagemErro}
        mensagemSucesso={salvo ? t('customerSaved') : ''}
        aoEditarCampo={() => {
          if (mensagemErro) setMensagemErro('');
        }}
      />
    </ScrollView>
  );
}