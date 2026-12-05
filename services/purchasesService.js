import firebase from '../firebase';

export const purchasesService = {
  async cadastrar(uid, compra) {
    const referencia = await firebase
      .firestore()
      .collection('usuarios')
      .doc(uid)
      .collection('compras')
      .add({
        categoria: compra.categoria,
        clienteId: compra.clienteId,
        clienteNome: compra.clienteNome,
        valor: Number(compra.valor),
        dataCompra: compra.data
          ? firebase.firestore.Timestamp.fromDate(
              new Date(`${compra.data}T12:00:00`)
            )
          : firebase.firestore.FieldValue.serverTimestamp(),
      });

    return referencia.id;
  },
  async listar(uid) {
    const snapshot = await firebase
      .firestore()
      .collection('usuarios')
      .doc(uid)
      .collection('compras')
      .get();

    return snapshot.docs.map((documento) => ({
      id: documento.id,
      ...documento.data(),
    }));
  },
};
