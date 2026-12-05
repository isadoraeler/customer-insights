
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function PurchaseCard({ purchase, customerName }) {
  const valor = Number(purchase?.valor || 0);

  const valorFormatado = valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

  const data = purchase?.data || purchase?.dataCompra;

  const dataFormatada = data
    ? String(data).slice(0, 10).split('-').reverse().join('/')
    : 'Data não informada';

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.customer}>
          {customerName || purchase?.clienteNome || 'Cliente'}
        </Text>

        <Text style={styles.value}>{valorFormatado}</Text>
      </View>

      <Text style={styles.category}>
        Categoria: {purchase?.categoria || 'Não informada'}
      </Text>

      <Text style={styles.date}>
        Data: {dataFormatada}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  customer: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    flex: 1,
  },
  value: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2563EB',
  },
  category: {
    fontSize: 14,
    color: '#4B5563',
    marginBottom: 5,
  },
  date: {
    fontSize: 13,
    color: '#6B7280',
  },
});