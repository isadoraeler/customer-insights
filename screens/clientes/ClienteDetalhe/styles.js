import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';

export default StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  centro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: colors.background,
  },
  mensagem: {
    marginTop: 12,
    fontSize: 14,
    color: colors.secondaryText,
  },
  erro: {
    fontSize: 14,
    color: colors.error,
    textAlign: 'center',
    marginBottom: 8,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  nome: {
    flex: 1,
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.text,
    marginRight: 12,
  },
  dado: {
    fontSize: 14,
    color: colors.text,
    marginTop: 2,
  },
  dadoSecundario: {
    fontSize: 12,
    color: colors.secondaryText,
    marginTop: 6,
    marginBottom: 8,
  },
  secao: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 16,
    marginBottom: 4,
  },
  compra: {
    paddingVertical: 12,
  },
  compraLinha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  compraCategoria: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.text,
  },
  compraValor: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.primary,
  },
  compraData: {
    fontSize: 12,
    color: colors.secondaryText,
    marginTop: 4,
  },
  botaoExcluir: {
    alignItems: 'center',
    padding: 12,
    marginTop: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.error,
    backgroundColor: colors.surface,
  },
  botaoExcluirTexto: {
    color: colors.error,
    fontWeight: 'bold',
  },
  modalFundo: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: 24,
  },
  modalCaixa: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 20,
  },
  modalTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  modalMensagem: {
    fontSize: 14,
    color: colors.secondaryText,
    marginBottom: 8,
  },
  botaoExcluirModal: {
    alignItems: 'center',
    padding: 12,
    marginTop: 10,
    borderRadius: 10,
    backgroundColor: colors.error,
  },
  botaoExcluirModalTexto: {
    color: colors.surface,
    fontWeight: 'bold',
  },
});