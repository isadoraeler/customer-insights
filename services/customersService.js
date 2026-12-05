import firebase from '../firebase';

function colecao(uid) {
  return firebase
    .firestore()
    .collection('usuarios')
    .doc(uid)
    .collection('clientes');
}

function montarDados(dados) {
  return {
    nome: dados.nome.trim(),
    email: dados.email.trim().toLowerCase(),
    telefone: dados.telefone.trim(),
    cidade: (dados.cidade || '').trim(),
  };
}

export const customersService = {
  async cadastrar(uid, dados) {
    const referencia = await colecao(uid).add({
      ...montarDados(dados),
      criadoEm: dados.criadoEm
        ? firebase.firestore.Timestamp.fromDate(dados.criadoEm)
        : firebase.firestore.FieldValue.serverTimestamp(),
    });

    return referencia.id;
  },

  async listar(uid) {
    const snapshot = await colecao(uid).get();

    return snapshot.docs.map((documento) => ({
      id: documento.id,
      ...documento.data(),
    }));
  },

  async buscarPorId(uid, clienteId) {
    const documento = await colecao(uid).doc(clienteId).get();

    if (!documento.exists) return null;

    return { id: documento.id, ...documento.data() };
  },

  async atualizar(uid, clienteId, dados) {
    const atualizacao = {
      ...montarDados(dados),
      atualizadoEm: firebase.firestore.FieldValue.serverTimestamp(),
    };

    if (dados.criadoEm) {
      atualizacao.criadoEm = firebase.firestore.Timestamp.fromDate(
        dados.criadoEm
      );
    }

    await colecao(uid).doc(clienteId).update(atualizacao);
  },

  async excluir(uid, clienteId) {
    await colecao(uid).doc(clienteId).delete();
  },
};