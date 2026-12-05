import React, { useMemo, useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import VendasNavBar from '../../components/VendasNavBar/index';
import { useLanguage } from '../../i18n';

const COLORS = { primary: '#4F46E5', warning: '#F59E0B', background: '#F5F7FB', text: '#1F2937', muted: '#6B7280', line: '#E5E7EB', amberBg: '#FFFBEB' };

function toDate(value) {
  if (!value) return null;
  if (typeof value.toDate === 'function') return value.toDate();
  if (value instanceof Date) return value;
  const text = String(value);
  const date = new Date(/^\d{4}-\d{2}-\d{2}$/.test(text) ? text + 'T00:00:00' : value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export default function ClientesEmRiscoScreen({ customers = [], purchases = [], navigation }) {
  const { language } = useLanguage();
  const words = language === 'en' ? {
    brand: 'Customer Insights', title: 'At-risk customers', subtitle: 'No purchase in over 60 days', create: 'Create a campaign for this group', inactivity: 'Inactivity period', all: 'All (> 60 days without a purchase)', d61: '61 to 90 days', d91: '91 to 180 days', d180: 'Over 180 days / Never purchased', customers: 'customers to reconnect', day: 'days without a purchase', never: 'Never purchased', last: 'Last purchase', none: 'No purchases recorded', spent: 'Total spent', empty: 'No at-risk customers found for this filter.', campaignName: (n) => 'Reactivation (' + n + ' at-risk customers)', customer: 'Customer'
  } : language === 'es' ? {
    brand: 'Customer Insights', title: 'Clientes en riesgo', subtitle: 'Sin comprar hace más de 60 días', create: 'Crear campaña para este grupo', inactivity: 'Tiempo de inactividad', all: 'Todos (> 60 días sin comprar)', d61: 'De 61 a 90 días', d91: 'De 91 a 180 días', d180: 'Más de 180 días / Nunca compró', customers: 'clientes para recuperar', day: 'días sin comprar', never: 'Nunca compró', last: 'Última compra', none: 'Sin compras registradas', spent: 'Total gastado', empty: 'No se encontraron clientes en riesgo para este filtro.', campaignName: (n) => 'Reactivación (' + n + ' clientes en riesgo)', customer: 'Cliente'
  } : {
    brand: 'Customer Insights', title: 'Clientes em risco', subtitle: 'Sem comprar há mais de 60 dias', create: 'Criar campanha para este grupo', inactivity: 'Tempo de inatividade', all: 'Todos (> 60 dias sem comprar)', d61: '61 a 90 dias', d91: '91 a 180 dias', d180: 'Mais de 180 dias / Nunca comprou', customers: 'clientes para reaproximar', day: 'dias sem comprar', never: 'Nunca comprou', last: 'Última compra', none: 'Sem compras registradas', spent: 'Total gasto', empty: 'Nenhum cliente em risco encontrado para este filtro.', campaignName: (n) => 'Reativação (' + n + ' clientes em risco)', customer: 'Cliente'
  };
  const locale = language === 'en' ? 'en-US' : language === 'es' ? 'es-ES' : 'pt-BR';
  const [inactivityFilter, setInactivityFilter] = useState('all60');

  const atRiskList = useMemo(() => {
    const now = new Date();
    const summaries = {};
    purchases.forEach((purchase) => {
      if (!purchase || !purchase.clienteId) return;
      const date = toDate(purchase.data || purchase.dataCompra);
      const summary = summaries[purchase.clienteId] || { lastDate: null, total: 0 };
      summary.total += Number(purchase.valor) || 0;
      if (date && (!summary.lastDate || date > summary.lastDate)) summary.lastDate = date;
      summaries[purchase.clienteId] = summary;
    });
    return customers.map((customer) => {
      const summary = summaries[customer.id];
      const lastDate = summary ? summary.lastDate : null;
      const daysInactive = lastDate ? Math.floor((now.getTime() - lastDate.getTime()) / 86400000) : null;
      return { customer, lastDate, daysInactive, totalSpent: summary ? summary.total : 0 };
    }).filter((item) => {
      if (item.daysInactive !== null && item.daysInactive <= 60) return false;
      if (inactivityFilter === '61_90') return item.daysInactive !== null && item.daysInactive >= 61 && item.daysInactive <= 90;
      if (inactivityFilter === '91_180') return item.daysInactive !== null && item.daysInactive >= 91 && item.daysInactive <= 180;
      if (inactivityFilter === 'over180') return item.daysInactive === null || item.daysInactive > 180;
      return true;
    }).sort((a, b) => (b.daysInactive === null ? Infinity : b.daysInactive) - (a.daysInactive === null ? Infinity : a.daysInactive));
  }, [customers, purchases, inactivityFilter]);

  const formatMoney = (value) => new Intl.NumberFormat(locale, { style: 'currency', currency: 'BRL' }).format(value || 0);
  const formatDate = (date) => date ? date.toLocaleDateString(locale) : words.none;
  const createCampaign = () => navigation && navigation.navigate('Campanhas', {
    prefillSegment: 'Em risco',
    prefillName: words.campaignName(atRiskList.length),
    autoOpenModal: true,
  });

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.brand}>{words.brand}</Text>
        <Text style={styles.title}>{words.title}</Text>
        <Text style={styles.subtitle}>{words.subtitle}</Text>
        <TouchableOpacity style={styles.cta} onPress={createCampaign} accessibilityRole="button">
          <Text style={styles.ctaText}>{words.create}</Text>
        </TouchableOpacity>
        <Text style={styles.filterLabel}>{words.inactivity}</Text>
        <View style={styles.pickerBox}>
          <Picker selectedValue={inactivityFilter} onValueChange={setInactivityFilter}>
            <Picker.Item label={words.all} value="all60" />
            <Picker.Item label={words.d61} value="61_90" />
            <Picker.Item label={words.d91} value="91_180" />
            <Picker.Item label={words.d180} value="over180" />
          </Picker>
        </View>
        <Text style={styles.count}>{atRiskList.length} {words.customers}</Text>
        {atRiskList.length ? atRiskList.map(({ customer, lastDate, daysInactive, totalSpent }) => (
          <View key={customer.id} style={styles.card}>
            <Text style={styles.name}>{customer.nome || words.customer}</Text>
            {(customer.telefone || customer.email) ? <Text style={styles.contact}>{customer.telefone || customer.email}</Text> : null}
            {customer.telefone && customer.email ? <Text style={styles.contact}>{customer.email}</Text> : null}
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{daysInactive === null ? words.never : daysInactive + ' ' + words.day}</Text>
            </View>
            <View style={styles.detailRow}><Text style={styles.detailLabel}>{words.last}</Text><Text style={styles.detailValue}>{formatDate(lastDate)}</Text></View>
            <View style={styles.detailRow}><Text style={styles.detailLabel}>{words.spent}</Text><Text style={styles.detailValue}>{formatMoney(totalSpent)}</Text></View>
          </View>
        )) : <Text style={styles.empty}>{words.empty}</Text>}
      </ScrollView>
      <VendasNavBar activeRoute="Clientes em risco" />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 16, paddingBottom: 20 },
  brand: { color: COLORS.primary, fontSize: 12, fontWeight: '800', marginBottom: 4 },
  title: { color: COLORS.text, fontSize: 22, fontWeight: '800' },
  subtitle: { color: COLORS.muted, fontSize: 12, marginTop: 4, marginBottom: 12 },
  cta: { backgroundColor: COLORS.primary, borderRadius: 10, paddingVertical: 13, alignItems: 'center', marginBottom: 14 },
  ctaText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  filterLabel: { fontSize: 12, fontWeight: '600', color: COLORS.text, marginBottom: 4 },
  pickerBox: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: COLORS.line, borderRadius: 10, overflow: 'hidden', marginBottom: 12 },
  count: { color: COLORS.text, fontSize: 12, fontWeight: '700', marginBottom: 9 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 12, borderWidth: 1, borderColor: COLORS.line, padding: 12, marginBottom: 9 },
  name: { color: COLORS.text, fontSize: 14, fontWeight: '700' },
  contact: { color: COLORS.muted, fontSize: 10, marginTop: 3 },
  badge: { backgroundColor: COLORS.amberBg, borderRadius: 7, paddingHorizontal: 9, paddingVertical: 6, marginTop: 8, marginBottom: 6 },
  badgeText: { color: '#B45309', fontSize: 10, fontWeight: '700' },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 },
  detailLabel: { color: COLORS.muted, fontSize: 10 },
  detailValue: { color: COLORS.text, fontSize: 10, fontWeight: '600' },
  empty: { textAlign: 'center', color: COLORS.muted, marginTop: 24, fontSize: 13 },
});