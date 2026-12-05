import React, { useEffect, useMemo, useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import CampaignForm from '../../components/CampaignForm/index';
import VendasNavBar from '../../components/VendasNavBar/index';
import { useLanguage } from '../../i18n';

const COLORS = {
  primary: '#4F46E5',
  teal: '#14B8A6',
  bg: '#F5F7FB',
  text: '#1F2937',
  muted: '#6B7280',
  line: '#E5E7EB',
  red: '#EF4444',
};

export default function CampanhasScreen({
  route,
  navigation,
  campaigns = [],
  purchases = [],
  onCreateCampaign,
  onUpdateCampaign,
  onDeleteCampaign,
}) {
  const { language } = useLanguage();
  const copy =
    language === 'en'
      ? {
          title: 'Campaigns',
          subtitle: 'Good offers create new connections.',
          new: 'New campaign',
          empty: 'No campaigns yet.',
          channel: 'Channel',
          period: 'Period',
          target: 'Target segment',
          discount: 'discount',
          result: 'Purchases linked',
          purchase: 'purchase',
          purchases: 'purchases',
          edit: 'Edit',
          remove: 'Delete',
          fallback: 'Untitled campaign',
        }
      : language === 'es'
      ? {
          title: 'Campañas',
          subtitle: 'Buenas ofertas crean nuevas conexiones.',
          new: 'Nueva campaña',
          empty: 'Aún no hay campañas.',
          channel: 'Canal',
          period: 'Período',
          target: 'Segmento objetivo',
          discount: 'de descuento',
          result: 'Compras vinculadas',
          purchase: 'compra',
          purchases: 'compras',
          edit: 'Editar',
          remove: 'Eliminar',
          fallback: 'Campaña sin nombre',
        }
      : {
          title: 'Campanhas',
          subtitle: 'Boas ofertas criam novas conexões.',
          new: 'Nova campanha',
          empty: 'Nenhuma campanha cadastrada ainda.',
          channel: 'Canal',
          period: 'Período',
          target: 'Segmento-alvo',
          discount: 'de desconto',
          result: 'Resultado das compras vinculadas',
          purchase: 'compra',
          purchases: 'compras',
          edit: 'Editar',
          remove: 'Excluir',
          fallback: 'Campanha sem nome',
        };
  const [localCampaigns, setLocalCampaigns] = useState(campaigns);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState(null);
  useEffect(() => setLocalCampaigns(campaigns), [campaigns]);
  useEffect(() => {
    if (route?.params?.autoOpenModal) {
      setEditingCampaign({
        nome: route.params.prefillName || '',
        canal: 'WhatsApp',
        periodo: '',
        segmentoAlvo: route.params.prefillSegment || 'Em risco',
        desconto: '',
      });
      setModalVisible(true);
      navigation?.setParams?.({ autoOpenModal: false });
    }
  }, [
    route?.params?.autoOpenModal,
    route?.params?.prefillName,
    route?.params?.prefillSegment,
    navigation,
  ]);
  const stats = useMemo(() => {
    const map = {};
    purchases.forEach((p) => {
      if (!p?.campanhaId) return;
      if (!map[p.campanhaId]) map[p.campanhaId] = { total: 0, count: 0 };
      map[p.campanhaId].total += Number(p.valor) || 0;
      map[p.campanhaId].count += 1;
    });
    return map;
  }, [purchases]);
  const money = (v) =>
    new Intl.NumberFormat(
      language === 'en' ? 'en-US' : language === 'es' ? 'es-ES' : 'pt-BR',
      { style: 'currency', currency: 'BRL' }
    ).format(Number(v) || 0);
  const openNew = () => {
    setEditingCampaign(null);
    setModalVisible(true);
  };
  const openEdit = (campaign) => {
    setEditingCampaign(campaign);
    setModalVisible(true);
  };
  const save = async (payload) => {
    if (payload.id) {
      if (onUpdateCampaign) await onUpdateCampaign(payload);
      else
        setLocalCampaigns((items) =>
          items.map((c) => (c.id === payload.id ? { ...c, ...payload } : c))
        );
    } else {
      if (onCreateCampaign) await onCreateCampaign(payload);
      else
        setLocalCampaigns((items) => [
          { ...payload, id: `local-${Date.now()}` },
          ...items,
        ]);
    }
  };
  const remove = async (campaign) => {
    if (onDeleteCampaign) await onDeleteCampaign(campaign.id);
    else
      setLocalCampaigns((items) => items.filter((c) => c.id !== campaign.id));
  };
  return (
    <View style={s.screen}>
      <ScrollView contentContainerStyle={s.content}>
        <Text style={s.brand}>Customer Insights</Text>
        <Text style={s.subtitle}>{copy.subtitle}</Text>
        <View style={s.titleRow}>
          <Text style={s.title}>{copy.title}</Text>
          <TouchableOpacity
            accessibilityRole="button"
            style={s.addButton}
            onPress={openNew}>
            <Text style={s.addText}>+ {copy.new}</Text>
          </TouchableOpacity>
        </View>
        {localCampaigns.length === 0 ? (
          <Text style={s.empty}>{copy.empty}</Text>
        ) : (
          localCampaigns.map((campaign, index) => {
            const stat = stats[campaign.id] || { total: 0, count: 0 };
            const target = campaign.segmentoAlvo || 'Todos';
            const targetColor =
              target === 'Em risco'
                ? '#7C3AED'
                : target === 'Recorrente'
                ? COLORS.teal
                : COLORS.primary;
            return (
              <View key={campaign.id || index} style={s.card}>
                <Text style={s.campaignName}>
                  {campaign.nome || copy.fallback}
                </Text>
                <Text style={s.meta}>
                  {copy.channel}: {campaign.canal || '—'} •{' '}
                  {campaign.periodo || campaign.dataInicio || '—'}
                </Text>
                <View style={s.badges}>
                  <View
                    style={[
                      s.segmentPill,
                      { backgroundColor: targetColor + '18' },
                    ]}>
                    <Text style={[s.segmentText, { color: targetColor }]}>
                      {target}
                    </Text>
                  </View>
                  <Text style={s.discount}>
                    {Number(campaign.desconto) || 0}% {copy.discount}
                  </Text>
                </View>
                <View style={s.resultBox}>
                  <Text style={s.resultValue}>{money(stat.total)}</Text>
                  <Text style={s.resultCount}>
                    {stat.count}{' '}
                    {stat.count === 1 ? copy.purchase : copy.purchases}
                  </Text>
                </View>
                <View style={s.actions}>
                  <TouchableOpacity
                    style={s.editBtn}
                    onPress={() => openEdit(campaign)}>
                    <Text style={s.editText}>{copy.edit}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={s.deleteBtn}
                    onPress={() => remove(campaign)}>
                    <Text style={s.deleteText}>{copy.remove}</Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          })
        )}
        <Text style={s.note}>
          {language === 'en'
            ? 'Results are calculated from purchases linked to each campaign.'
            : language === 'es'
            ? 'Los resultados se calculan con las compras vinculadas a cada campaña.'
            : 'Os resultados são calculados pelas compras vinculadas a cada campanha.'}
        </Text>
      </ScrollView>
      <VendasNavBar activeRoute="Campanhas" />
      <CampaignForm
        visible={modalVisible}
        onClose={() => {
          setModalVisible(false);
          setEditingCampaign(null);
        }}
        onSave={save}
        initialCampaign={editingCampaign}
      />
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 16, paddingBottom: 82 },
  brand: { color: COLORS.primary, fontSize: 14, fontWeight: '700' },
  subtitle: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 3,
    marginBottom: 18,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  title: { color: COLORS.text, fontSize: 21, fontWeight: '800' },
  addButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  addText: { color: '#FFF', fontWeight: '700', fontSize: 12 },
  empty: {
    color: COLORS.muted,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 36,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 14,
    padding: 13,
    marginBottom: 11,
    borderWidth: 1,
    borderColor: COLORS.line,
  },
  campaignName: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 4,
  },
  meta: { color: COLORS.muted, fontSize: 10 },
  badges: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 9,
    marginBottom: 9,
  },
  segmentPill: {
    borderRadius: 8,
    paddingVertical: 4,
    paddingHorizontal: 9,
    marginRight: 8,
  },
  segmentText: { fontSize: 10, fontWeight: '700' },
  discount: { color: COLORS.muted, fontSize: 10 },
  resultBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#E8FAF7',
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 8,
  },
  resultValue: { color: '#0F766E', fontSize: 13, fontWeight: '800' },
  resultCount: { color: '#0F766E', fontSize: 9 },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  editBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 8,
    paddingVertical: 7,
    alignItems: 'center',
    marginRight: 8,
  },
  editText: { color: COLORS.primary, fontWeight: '700', fontSize: 11 },
  deleteBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#FECACA',
    borderRadius: 8,
    paddingVertical: 7,
    alignItems: 'center',
  },
  deleteText: { color: COLORS.red, fontWeight: '700', fontSize: 11 },
  note: { color: COLORS.muted, fontSize: 10, marginTop: 2, marginBottom: 12 },
});
