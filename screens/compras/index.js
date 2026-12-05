import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import PurchaseCard from '../../components/PurchaseCard/index';
import PurchaseForm from '../../components/PurchaseForm/index';
import VendasNavBar from '../../components/VendasNavBar/index';
import { useLanguage } from '../../i18n';
import { useFocusEffect } from '@react-navigation/native';

export default function ComprasScreen({
  purchases = [],
  customers = [],
  onCreatePurchase,
}) {
  const { language } = useLanguage();
  const [modalVisible, setModalVisible] = useState(false);
  const [podeAbrirNovo, setPodeAbrirNovo] = useState(false);
  const podeAbrirNovoRef = React.useRef(false);
  const timerReativarRef = React.useRef(null);
  const [selectedCustomerId, setSelectedCustomerId] = useState('');
  const [periodFilter, setPeriodFilter] = useState('all');

  // Evita que o toque de navegação também acione o botão que acabou de aparecer.
  useFocusEffect(
    React.useCallback(() => {
      setModalVisible(false);
      podeAbrirNovoRef.current = false;
      setPodeAbrirNovo(false);
      const timerFoco = setTimeout(() => {
        podeAbrirNovoRef.current = true;
        setPodeAbrirNovo(true);
      }, 500);

      return () => {
        clearTimeout(timerFoco);
        clearTimeout(timerReativarRef.current);
        podeAbrirNovoRef.current = false;
        setPodeAbrirNovo(false);
        setModalVisible(false);
      };
    }, [])
  );

  function fecharFormularioCompra() {
    podeAbrirNovoRef.current = false;
    setPodeAbrirNovo(false);
    setModalVisible(false);
    clearTimeout(timerReativarRef.current);
    timerReativarRef.current = setTimeout(() => {
      podeAbrirNovoRef.current = true;
      setPodeAbrirNovo(true);
    }, 350);
  }

  // O modal só fecha quando o salvamento der certo (quem fecha é o PurchaseForm).
  // Se falhar, o erro sobe para o formulário, que mostra a mensagem e mantém
  // os campos preenchidos.
  async function handleCreatePurchase(purchase) {
    await onCreatePurchase(purchase);
  }

  const copy =
    language === 'en'
      ? {
          title: 'Purchases',
          subtitle: 'Keep track of your business.',
          new: 'New purchase',
          customer: 'Customer',
          allCustomers: 'All customers',
          period: 'Period',
          all: 'All periods',
          seven: 'Last 7 days',
          thirty: 'Last 30 days',
          month: 'This month',
          registered: 'Recorded purchases',
          empty: 'No purchases match these filters.',
          fallback: 'Customer',
        }
      : language === 'es'
      ? {
          title: 'Compras',
          subtitle: 'Lleva el control de tu negocio.',
          new: 'Nueva compra',
          customer: 'Cliente',
          allCustomers: 'Todos los clientes',
          period: 'Período',
          all: 'Todos los períodos',
          seven: 'Últimos 7 días',
          thirty: 'Últimos 30 días',
          month: 'Este mes',
          registered: 'Compras registradas',
          empty: 'No hay compras con estos filtros.',
          fallback: 'Cliente',
        }
      : {
          title: 'Compras',
          subtitle: 'Acompanhe as vendas do seu negócio.',
          new: 'Nova compra',
          customer: 'Cliente',
          allCustomers: 'Todos os clientes',
          period: 'Período',
          all: 'Todos os períodos',
          seven: 'Últimos 7 dias',
          thirty: 'Últimos 30 dias',
          month: 'Este mês',
          registered: 'Compras registradas',
          empty: 'Nenhuma compra encontrada com os filtros atuais.',
          fallback: 'Cliente',
        };

  const filteredPurchases = useMemo(() => {
    const now = new Date();
    const monthPrefix = now.toISOString().slice(0, 7);

    return purchases.filter((item) => {
      if (selectedCustomerId && item.clienteId !== selectedCustomerId) {
        return false;
      }

      if (periodFilter === 'all' || !item.data) {
        return true;
      }

      if (periodFilter === 'month') {
        return String(item.data).startsWith(monthPrefix);
      }

      const date = new Date(`${String(item.data).slice(0, 10)}T00:00:00`);

      if (Number.isNaN(date.getTime())) {
        return true;
      }

      const days = (now - date) / 86400000;
      return periodFilter === '7d' ? days <= 7 : days <= 30;
    });
  }, [purchases, selectedCustomerId, periodFilter]);

  const customerName = (purchase) =>
    purchase.clienteNome ||
    customers.find((customer) => customer.id === purchase.clienteId)?.nome ||
    copy.fallback;

  return (
    <View style={styles.screen}>
      <FlatList
        data={filteredPurchases}
        keyExtractor={(item, index) => String(item.id || index)}
        renderItem={({ item }) => (
          <PurchaseCard
            purchase={item}
            customerName={customerName(item)}
          />
        )}
        ListHeaderComponent={
          <View>
            <View style={styles.brand}>
              <View>
                <Text style={styles.brandName}>Customer Insights</Text>
                <Text style={styles.subtitle}>{copy.subtitle}</Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.newButton}
              onPress={() => {
                if (podeAbrirNovoRef.current) setModalVisible(true);
              }}
              disabled={!podeAbrirNovo}
              accessibilityRole="button">
              <Text style={styles.newButtonText}>+ {copy.new}</Text>
            </TouchableOpacity>

            <View style={styles.filterGroup}>
              <Text style={styles.label}>{copy.customer}</Text>
              <View style={styles.pickerBox}>
                <Picker
                  selectedValue={selectedCustomerId}
                  onValueChange={setSelectedCustomerId}>
                  <Picker.Item label={copy.allCustomers} value="" />
                  {customers.map((customer) => (
                    <Picker.Item
                      key={customer.id}
                      label={customer.nome}
                      value={customer.id}
                    />
                  ))}
                </Picker>
              </View>
            </View>

            <View style={styles.filterGroup}>
              <Text style={styles.label}>{copy.period}</Text>
              <View style={styles.pickerBox}>
                <Picker
                  selectedValue={periodFilter}
                  onValueChange={setPeriodFilter}>
                  <Picker.Item label={copy.all} value="all" />
                  <Picker.Item label={copy.seven} value="7d" />
                  <Picker.Item label={copy.thirty} value="30d" />
                  <Picker.Item label={copy.month} value="month" />
                </Picker>
              </View>
            </View>

            <Text style={styles.sectionTitle}>{copy.registered}</Text>
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.empty}>{copy.empty}</Text>
        }
        contentContainerStyle={styles.content}
      />

      {modalVisible ? (
        <PurchaseForm
          visible={modalVisible}
          onClose={fecharFormularioCompra}
          onSave={handleCreatePurchase}
          customers={customers}
        />
      ) : null}

      <VendasNavBar activeRoute="Compras" />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 76,
    flexGrow: 1,
  },
  brand: {
    marginBottom: 18,
  },
  brandName: {
    color: '#4F46E5',
    fontSize: 18,
    fontWeight: '700',
  },
  subtitle: {
    color: '#6B7280',
    fontSize: 12,
    marginTop: 4,
  },
  newButton: {
    backgroundColor: '#4F46E5',
    paddingVertical: 13,
    borderRadius: 11,
    alignItems: 'center',
    marginBottom: 16,
  },
  newButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  filterGroup: {
    marginBottom: 10,
  },
  label: {
    color: '#374151',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
  },
  pickerBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    overflow: 'hidden',
  },
  sectionTitle: {
    color: '#1F2937',
    fontSize: 15,
    fontWeight: '700',
    marginTop: 8,
    marginBottom: 10,
  },
  empty: {
    color: '#6B7280',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 22,
  },
});