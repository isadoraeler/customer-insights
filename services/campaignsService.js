import firebase from '../firebase';

function prepararDados(campanha) {
  return {
    nome: String(campanha.nome || '').trim(),
    canal: String(campanha.canal || '').trim(),
    periodo: String(campanha.periodo || '').trim(),
    segmentoAlvo: String(campanha.segmentoAlvo || 'Todos'),
    desconto: Number(campanha.desconto) || 0,
  };
}

export const campaignsService = {
  async cadastrar(uid, campanha) {
    const referencia = await firebase
      .firestore()
      .collection('usuarios')
      .doc(uid)
      .collection('campanhas')
      .add({
        ...prepararDados(campanha),
        criadoEm: firebase.firestore.FieldValue.serverTimestamp(),
      });

    return referencia.id;
  },

  async listar(uid) {
    const snapshot = await firebase
      .firestore()
      .collection('usuarios')
      .doc(uid)
      .collection('campanhas')
      .get();

    return snapshot.docs.map((documento) => ({
      id: documento.id,
      ...documento.data(),
    }));
  },

  async atualizar(uid, campanhaId, campanha) {
    await firebase
      .firestore()
      .collection('usuarios')
      .doc(uid)
      .collection('campanhas')
      .doc(campanhaId)
      .update({
        ...prepararDados(campanha),
        atualizadoEm: firebase.firestore.FieldValue.serverTimestamp(),
      });
  },

  async excluir(uid, campanhaId) {
    await firebase
      .firestore()
      .collection('usuarios')
      .doc(uid)
      .collection('campanhas')
      .doc(campanhaId)
      .delete();
  },
};