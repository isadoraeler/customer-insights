import React from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Formik } from 'formik';
import { Picker } from '@react-native-picker/picker';
import { useLanguage } from '../../i18n';
import { parseValor, dataISOValida } from '../../utils/formatters';

const CATEGORIAS = [
  { value: 'Produtos', key: 'categoryProducts' },
  { value: 'Serviços', key: 'categoryServices' },
  { value: 'Assinatura', key: 'categorySubscription' },
  { value: 'Outros', key: 'categoryOther' },
];

export default function PurchaseForm({
  visible,
  onClose,
  onSave,
  customers = [],
}) {
  const hoje = new Date().toISOString().slice(0, 10);
  const { t } = useLanguage();

  const validar = (values) => {
    const errors = {};

    if (!values.clienteId) {
      errors.clienteId = t('purchaseSelectCustomerError');
    }

    const valorNumerico = parseValor(values.valor);
    if (!(valorNumerico > 0)) {
      errors.valor = t('purchaseAmountError');
    }

    if (!values.categoria) {
      errors.categoria = t('purchaseSelectCategoryError');
    }

    if (!dataISOValida(values.data)) {
      errors.data = t('purchaseDateFormatError');
    }

    return errors;
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.title}>{t('newPurchase')}</Text>

          <Formik
            enableReinitialize
            initialValues={{
              clienteId: customers[0]?.id || '',
              valor: '',
              categoria: CATEGORIAS[0].value,
              data: hoje,
            }}
            validate={validar}
            onSubmit={async (
              values,
              { resetForm, setSubmitting, setStatus }
            ) => {
              setStatus(null);
              try {
                const clienteSelecionado = customers.find(
                  (c) => c.id === values.clienteId
                );

                await onSave({
                  clienteId: values.clienteId,
                  clienteNome: clienteSelecionado?.nome || '',
                  valor: parseValor(values.valor),
                  categoria: values.categoria,
                  data: values.data,
                });

                resetForm();
                onClose();
              } catch (error) {
                // Mantém o modal aberto com o que foi digitado e avisa o erro.
                console.log('Erro ao salvar compra:', error);
                setStatus(t('purchaseSaveError'));
              } finally {
                setSubmitting(false);
              }
            }}>
            {({
              values,
              errors,
              touched,
              status,
              handleChange,
              handleBlur,
              handleSubmit,
              setFieldValue,
              isSubmitting,
            }) => (
              <View>
                <Text style={styles.label}>{t('customer')}</Text>

                <View style={styles.pickerBox}>
                  <Picker
                    selectedValue={values.clienteId}
                    onValueChange={(itemValue) =>
                      setFieldValue('clienteId', itemValue)
                    }>
                    <Picker.Item
                      label={t('selectCustomerPlaceholder')}
                      value=""
                    />

                    {customers.map((cliente) => (
                      <Picker.Item
                        key={cliente.id}
                        label={cliente.nome}
                        value={cliente.id}
                      />
                    ))}
                  </Picker>
                </View>

                {touched.clienteId && errors.clienteId ? (
                  <Text style={styles.errorText}>{errors.clienteId}</Text>
                ) : null}

                <Text style={styles.label}>{t('purchaseAmountBRL')}</Text>

                <TextInput
                  style={styles.input}
                  placeholder={t('purchaseAmountPlaceholder')}
                  keyboardType="decimal-pad"
                  value={values.valor}
                  onChangeText={handleChange('valor')}
                  onBlur={handleBlur('valor')}
                />

                {touched.valor && errors.valor ? (
                  <Text style={styles.errorText}>{errors.valor}</Text>
                ) : null}

                <Text style={styles.label}>{t('category')}</Text>

                <View style={styles.pickerBox}>
                  <Picker
                    selectedValue={values.categoria}
                    onValueChange={(itemValue) =>
                      setFieldValue('categoria', itemValue)
                    }>
                    {CATEGORIAS.map((categoria) => (
                      <Picker.Item
                        key={categoria.value}
                        label={t(categoria.key)}
                        value={categoria.value}
                      />
                    ))}
                  </Picker>
                </View>

                {touched.categoria && errors.categoria ? (
                  <Text style={styles.errorText}>{errors.categoria}</Text>
                ) : null}

                <Text style={styles.label}>{t('purchaseDateFormat')}</Text>

                <TextInput
                  style={styles.input}
                  placeholder="2026-11-26"
                  value={values.data}
                  onChangeText={handleChange('data')}
                  onBlur={handleBlur('data')}
                />

                {touched.data && errors.data ? (
                  <Text style={styles.errorText}>{errors.data}</Text>
                ) : null}

                {status ? (
                  <Text style={[styles.errorText, styles.saveError]}>
                    {status}
                  </Text>
                ) : null}

                <View style={styles.footer}>
                  <TouchableOpacity
                    style={[styles.button, styles.cancelButton]}
                    onPress={onClose}
                    accessibilityRole="button">
                    <Text style={styles.cancelText}>{t('cancel')}</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.button, styles.saveButton]}
                    onPress={handleSubmit}
                    accessibilityRole="button"
                    type="button"
                    disabled={isSubmitting}>
                    <Text style={styles.saveText}>
                      {isSubmitting ? t('saving') : t('save')}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </Formik>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'center',
    padding: 16,
  },
  modalContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 18,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 10,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
    marginTop: 8,
    marginBottom: 4,
  },
  pickerBox: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    overflow: 'hidden',
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 14,
    color: '#111827',
  },
  errorText: {
    fontSize: 12,
    color: '#DC2626',
    marginTop: 2,
  },
  saveError: {
    marginTop: 10,
    fontSize: 13,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 16,
    gap: 10,
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  cancelButton: {
    backgroundColor: '#F3F4F6',
  },
  cancelText: {
    color: '#374151',
    fontWeight: '600',
  },
  saveButton: {
    backgroundColor: '#2563EB',
  },
  saveText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});