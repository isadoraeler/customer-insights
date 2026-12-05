import React from 'react';
import {
  Modal,
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Formik } from 'formik';
import { Picker } from '@react-native-picker/picker';
import { useLanguage } from '../../i18n';

const CANAIS = [
  { value: 'WhatsApp', key: 'channelWhatsApp' },
  { value: 'E-mail', key: 'channelEmail' },
  { value: 'Instagram', key: 'channelInstagram' },
  { value: 'Presencial', key: 'channelInPerson' },
  { value: 'Outro', key: 'channelOther' },
];

const SEGMENTOS = [
  { value: 'Todos', key: 'allSegments' },
  { value: 'Novo', key: 'segmentNew' },
  { value: 'Recorrente', key: 'segmentRecurring' },
  { value: 'Ocasional', key: 'segmentOccasional' },
  { value: 'Em risco', key: 'segmentAtRisk' },
];

export default function CampaignForm({
  visible,
  onClose,
  onSave,
  initialCampaign = null,
}) {
  const { t } = useLanguage();

  const initialValues = {
    nome: initialCampaign?.nome || '',
    canal: initialCampaign?.canal || 'WhatsApp',
    periodo: initialCampaign?.periodo || '',
    segmentoAlvo: initialCampaign?.segmentoAlvo || 'Todos',
    desconto:
      initialCampaign?.desconto !== undefined &&
      initialCampaign?.desconto !== null
        ? String(initialCampaign.desconto)
        : '',
  };

  const validate = (values) => {
    const errors = {};

    if (!values.nome || !values.nome.trim()) {
      errors.nome = t('campaignNameRequired');
    }

    if (!values.canal) {
      errors.canal = t('campaignChannelRequired');
    }

    if (!values.periodo || !values.periodo.trim()) {
      errors.periodo = t('campaignPeriodRequired');
    }

    if (values.desconto !== '') {
      const num = Number(String(values.desconto).replace(',', '.'));
      if (Number.isNaN(num) || num < 0 || num > 100) {
        errors.desconto = t('campaignDiscountError');
      }
    }

    return errors;
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.modalCard}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.title}>
              {initialCampaign ? t('editCampaign') : t('newCampaign')}
            </Text>

            <Formik
              enableReinitialize
              initialValues={initialValues}
              validate={validate}
              onSubmit={async (values, { setSubmitting, resetForm }) => {
                const parsedDiscount =
                  values.desconto === ''
                    ? 0
                    : Number(String(values.desconto).replace(',', '.'));

                const payload = {
                  ...(initialCampaign?.id ? { id: initialCampaign.id } : {}),
                  nome: values.nome.trim(),
                  canal: values.canal,
                  periodo: values.periodo.trim(),
                  segmentoAlvo: values.segmentoAlvo,
                  desconto: parsedDiscount,
                };

                try {
                  if (onSave) {
                    await onSave(payload);
                  }
                  resetForm();
                  onClose();
                } finally {
                  setSubmitting(false);
                }
              }}>
              {({
                handleChange,
                handleBlur,
                handleSubmit,
                setFieldValue,
                values,
                errors,
                touched,
                isSubmitting,
              }) => (
                <View>
                  <Text style={styles.label}>{t('campaignName')}</Text>
                  <TextInput
                    style={styles.input}
                    placeholder={t('campaignNamePlaceholder')}
                    value={values.nome}
                    onChangeText={handleChange('nome')}
                    onBlur={handleBlur('nome')}
                  />
                  {touched.nome && errors.nome ? (
                    <Text style={styles.error}>{errors.nome}</Text>
                  ) : null}

                  <Text style={styles.label}>{t('channel')}</Text>
                  <View style={styles.pickerBox}>
                    <Picker
                      selectedValue={values.canal}
                      onValueChange={(val) => setFieldValue('canal', val)}>
                      {CANAIS.map((canal) => (
                        <Picker.Item
                          key={canal.value}
                          label={t(canal.key)}
                          value={canal.value}
                        />
                      ))}
                    </Picker>
                  </View>
                  {touched.canal && errors.canal ? (
                    <Text style={styles.error}>{errors.canal}</Text>
                  ) : null}

                  <Text style={styles.label}>{t('period')}</Text>
                  <TextInput
                    style={styles.input}
                    placeholder={t('campaignPeriodPlaceholder')}
                    value={values.periodo}
                    onChangeText={handleChange('periodo')}
                    onBlur={handleBlur('periodo')}
                  />
                  {touched.periodo && errors.periodo ? (
                    <Text style={styles.error}>{errors.periodo}</Text>
                  ) : null}

                  <Text style={styles.label}>{t('targetSegment')}</Text>
                  <View style={styles.pickerBox}>
                    <Picker
                      selectedValue={values.segmentoAlvo}
                      onValueChange={(val) =>
                        setFieldValue('segmentoAlvo', val)
                      }>
                      {SEGMENTOS.map((segmento) => (
                        <Picker.Item
                          key={segmento.value}
                          label={t(segmento.key)}
                          value={segmento.value}
                        />
                      ))}
                    </Picker>
                  </View>

                  <Text style={styles.label}>{t('discountPercent')}</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="15"
                    keyboardType="numeric"
                    value={values.desconto}
                    onChangeText={handleChange('desconto')}
                    onBlur={handleBlur('desconto')}
                  />
                  {touched.desconto && errors.desconto ? (
                    <Text style={styles.error}>{errors.desconto}</Text>
                  ) : null}

                  <View style={styles.actions}>
                    <TouchableOpacity
                      style={styles.cancelBtn}
                      onPress={onClose}
                      disabled={isSubmitting}>
                      <Text style={styles.cancelText}>{t('cancel')}</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.saveBtn}
                      onPress={handleSubmit}
                      disabled={isSubmitting}>
                      <Text style={styles.saveText}>
                        {isSubmitting ? t('saving') : t('save')}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              )}
            </Formik>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'center',
    padding: 16,
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 18,
    maxHeight: '90%',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#111827',
    marginBottom: 10,
    backgroundColor: '#FFFFFF',
  },
  pickerBox: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 10,
    backgroundColor: '#FFFFFF',
  },
  error: {
    color: '#DC2626',
    fontSize: 12,
    marginBottom: 10,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 8,
  },
  cancelBtn: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    backgroundColor: '#E5E7EB',
    marginRight: 10,
  },
  cancelText: {
    color: '#374151',
    fontWeight: '600',
  },
  saveBtn: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#2563EB',
  },
  saveText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});