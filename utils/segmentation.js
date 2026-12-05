function converterData(valor) {
  if (!valor) return null;
  if (valor instanceof Date) return valor;
  if (typeof valor.toDate === 'function') return valor.toDate();

  const data = new Date(valor);
  return Number.isNaN(data.getTime()) ? null : data;
}

export function getSegment(cliente, compras, agora = new Date()) {
  const comprasDoCliente = compras.filter(
    (compra) => compra.clienteId === cliente.id
  );

  const datasCompras = comprasDoCliente
    .map((compra) => converterData(compra.dataCompra))
    .filter(Boolean)
    .sort((a, b) => b.getTime() - a.getTime());

  const criadoEm = converterData(cliente.criadoEm);
  const ultimaCompra = datasCompras[0] || criadoEm;
  const diasDesdeUltimaCompra = ultimaCompra
    ? (agora.getTime() - ultimaCompra.getTime()) / (1000 * 60 * 60 * 24)
    : 0;

  if (ultimaCompra && diasDesdeUltimaCompra > 60) {
    return 'Em risco';
  }

  const limite90Dias = agora.getTime() - 90 * 24 * 60 * 60 * 1000;
  const comprasNosUltimos90Dias = datasCompras.filter(
    (data) => data.getTime() >= limite90Dias && data.getTime() <= agora.getTime()
  ).length;

  if (comprasNosUltimos90Dias >= 3) {
    return 'Recorrente';
  }

  const diasDesdeCadastro = criadoEm
    ? (agora.getTime() - criadoEm.getTime()) / (1000 * 60 * 60 * 24)
    : Infinity;

  if (diasDesdeCadastro < 30 || comprasDoCliente.length === 1) {
    return 'Novo';
  }

  return 'Ocasional';
}