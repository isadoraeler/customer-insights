import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import AppCard from '../../../components/Card';
import ScreenHeader from '../../../components/ScreenHeader';
import { useAuth } from '../../../context/AuthContext';
import { useLanguage } from '../../../i18n';
import { customersService } from '../../../services/customersService';
import { purchasesService } from '../../../services/purchasesService';
import { getSegment } from '../../../utils/segmentation';
import { colors } from '../../../theme/colors';
import styles from './styles';

function IndicadorCard({ icone, cor, titulo, valor }) {
  return (
    <AppCard style={styles.metricCard}>
      <Text style={[styles.metricIcon, { color: cor }]}>{icone}</Text>
      <Text style={styles.metricTitle}>{titulo}</Text>
      <Text style={styles.metricValue}>{valor}</Text>
    </AppCard>
  );
}

export default function DashboardScreen({ navigation }) {
  const { t, language } = useLanguage();
  const { usuarioLogado } = useAuth();

  const [listaClientes, setListaClientes] = React.useState([]);
  const [compras, setCompras] = React.useState([]);
  const [carregando, setCarregando] = React.useState(true);
  const [erroDashboard, setErroDashboard] = React.useState(false);

  useFocusEffect(
    React.useCallback(() => {
      let ativo = true;

      async function carregarDados() {
        if (!usuarioLogado?.id) {
          if (ativo) {
            setErroDashboard(true);
            setCarregando(false);
          }
          return;
        }

        try {
          setCarregando(true);
          setErroDashboard(false);

          const [clientes, comprasCarregadas] = await Promise.all([
            customersService.listar(usuarioLogado.id),
            purchasesService.listar(usuarioLogado.id),
          ]);

          if (ativo) {
            setListaClientes(clientes);
            setCompras(comprasCarregadas);
          }
        } catch (erro) {
          console.log('Erro ao carregar dados do Dashboard:', erro);
          if (ativo) setErroDashboard(true);
        } finally {
          if (ativo) setCarregando(false);
        }
      }

      carregarDados();

      return () => {
        ativo = false;
      };
    }, [usuarioLogado?.id])
  );

  if (erroDashboard && !carregando) {
    return (
      <View style={styles.errorContainer}>
        <ScreenHeader title={t('dashboard')} />
        <Text style={styles.error}>{t('dashboardLoadError')}</Text>
      </View>
    );
  }

  const agora = new Date();

  const comprasDoMes = compras.filter((compra) => {
    const data = compra.dataCompra?.toDate?.();

    return (
      data &&
      data.getMonth() === agora.getMonth() &&
      data.getFullYear() === agora.getFullYear()
    );
  });

  const vendasDoMes = comprasDoMes.reduce(
    (total, compra) => total + (Number(compra.valor) || 0),
    0
  );

  const ticketMedio = comprasDoMes.length
    ? vendasDoMes / comprasDoMes.length
    : 0;

  const locale =
    language === 'en' ? 'en-US' : language === 'es' ? 'es-ES' : 'pt-BR';

  const formatarMoeda = (valor) =>
    new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'BRL',
    }).format(valor);

  const vendasUltimosMeses = Array.from({ length: 6 }, (_, indice) => {
    const mes = new Date();
    mes.setDate(1);
    mes.setHours(0, 0, 0, 0);
    mes.setMonth(mes.getMonth() - (5 - indice));

    const total = compras.reduce((soma, compra) => {
      const data = compra.dataCompra?.toDate?.();

      if (
        data &&
        data.getMonth() === mes.getMonth() &&
        data.getFullYear() === mes.getFullYear()
      ) {
        return soma + (Number(compra.valor) || 0);
      }

      return soma;
    }, 0);

    return {
      nome: mes.toLocaleDateString(locale, { month: 'short' }),
      total,
    };
  });

  const maiorVendaMensal = Math.max(
    ...vendasUltimosMeses.map((item) => item.total),
    1
  );

  const contagemSegmentos = {
    Novo: 0,
    Recorrente: 0,
    Ocasional: 0,
    'Em risco': 0,
  };

  listaClientes.forEach((cliente) => {
    const segmento = getSegment(cliente, compras);
    if (contagemSegmentos[segmento] !== undefined) {
      contagemSegmentos[segmento] += 1;
    }
  });

  const segmentosDashboard = [
    { nome: 'Novo', chave: 'segmentNew', cor: colors.primary },
    { nome: 'Recorrente', chave: 'segmentRecurring', cor: colors.secondary },
    { nome: 'Ocasional', chave: 'segmentOccasional', cor: '#9CA3AF' },
    { nome: 'Em risco', chave: 'segmentAtRisk', cor: colors.warning },
  ];

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.intro}>
        <View style={styles.introText}>
          <Text style={styles.brandName}>Customer Insights</Text>
          <Text style={styles.greeting}>
            {t('welcome')}, {usuarioLogado?.nome || ''}!
          </Text>
          <Text style={styles.subtitle}>{t('dashboardSubtitle')}</Text>
        </View>

        <TouchableOpacity
          style={styles.languageButton}
          onPress={() => navigation.navigate('Idioma')}
          accessibilityRole="button"
          accessibilityLabel={t('language')}>
          <Text style={styles.languageIcon}>◎</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.metricsGrid}>
        <IndicadorCard
          icone="♙"
          cor={colors.primary}
          titulo={t('registeredCustomersCount')}
          valor={carregando ? '...' : listaClientes.length}
        />
        <IndicadorCard
          icone="↗"
          cor={colors.secondary}
          titulo={t('monthlySales')}
          valor={carregando ? '...' : formatarMoeda(vendasDoMes)}
        />
        <IndicadorCard
          icone="▣"
          cor={colors.primary}
          titulo={t('averageTicket')}
          valor={carregando ? '...' : formatarMoeda(ticketMedio)}
        />
        <IndicadorCard
          icone="△"
          cor={colors.warning}
          titulo={t('atRiskCustomers')}
          valor={carregando ? '...' : contagemSegmentos['Em risco']}
        />
      </View>

      <AppCard>
        <Text style={styles.sectionTitle}>{t('customersBySegment')}</Text>

        {segmentosDashboard.map((segmento) => {
          const quantidade = contagemSegmentos[segmento.nome];
          const percentual = listaClientes.length
            ? (quantidade / listaClientes.length) * 100
            : 0;

          return (
            <View key={segmento.nome} style={styles.chartItem}>
              <View style={styles.chartLabelRow}>
                <Text style={styles.chartLabel}>{t(segmento.chave)}</Text>
                <Text style={styles.chartValue}>{quantidade}</Text>
              </View>

              <View style={styles.barTrack}>
                <View
                  style={[
                    styles.barFill,
                    {
                      width: `${percentual}%`,
                      backgroundColor: segmento.cor,
                    },
                  ]}
                />
              </View>
            </View>
          );
        })}
      </AppCard>

      <AppCard>
        <Text style={styles.sectionTitle}>{t('salesLastMonths')}</Text>

        {vendasUltimosMeses.map((mes) => {
          const percentual = (mes.total / maiorVendaMensal) * 100;

          return (
            <View key={mes.nome} style={styles.chartItem}>
              <View style={styles.chartLabelRow}>
                <Text style={styles.chartLabel}>{mes.nome}</Text>
                <Text style={styles.chartValue}>
                  {formatarMoeda(mes.total)}
                </Text>
              </View>

              <View style={styles.barTrack}>
                <View
                  style={[
                    styles.barFill,
                    {
                      width: `${percentual}%`,
                      backgroundColor: colors.secondary,
                    },
                  ]}
                />
              </View>
            </View>
          );
        })}
      </AppCard>

      <Text style={styles.sectionTitle}>{t('quickAccess')}</Text>

      <View style={styles.quickAccessGrid}>
        <TouchableOpacity
          style={styles.quickAccessItem}
          onPress={() => navigation.navigate('Clientes')}
          accessibilityRole="button">
          <AppCard style={styles.quickCard}>
            <Text style={[styles.quickIcon, { color: colors.primary }]}>♙</Text>
            <Text style={styles.quickLabel}>{t('customers')}</Text>
          </AppCard>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.quickAccessItem}
          onPress={() => navigation.navigate('Vendas e campanhas')}
          accessibilityRole="button">
          <AppCard style={styles.quickCard}>
            <Text style={[styles.quickIcon, { color: colors.secondary }]}>
              ↗
            </Text>
            <Text style={styles.quickLabel}>{t('salesCampaigns')}</Text>
          </AppCard>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.quickAccessItem}
          onPress={() => navigation.navigate('Clientes em risco')}
          accessibilityRole="button">
          <AppCard style={styles.quickCard}>
            <Text style={[styles.quickIcon, { color: colors.warning }]}>△</Text>
            <Text style={styles.quickLabel}>{t('atRiskCustomers')}</Text>
          </AppCard>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.quickAccessItem}
          onPress={() => navigation.navigate('Campanhas')}
          accessibilityRole="button">
          <AppCard style={styles.quickCard}>
            <Text style={[styles.quickIcon, { color: colors.primary }]}>◈</Text>
            <Text style={styles.quickLabel}>{t('campaigns')}</Text>
          </AppCard>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}