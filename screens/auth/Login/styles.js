import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';

export default StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingTop: 36,
    paddingBottom: 28,
  },
  brand: {
    marginBottom: 38,
  },
  brandName: {
    color: colors.primary,
    fontSize: 18,
    fontWeight: 'bold',
  },
  brandTagline: {
    color: colors.secondaryText,
    fontSize: 12,
    marginTop: 4,
  },
  heading: {
    marginBottom: 24,
  },
  eyebrow: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: 'bold',
  },
  description: {
    color: colors.secondaryText,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 8,
  },
  field: {
    marginBottom: 16,
  },
  label: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 7,
  },
  input: {
    height: 48,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    color: colors.text,
    fontSize: 14,
  },
  passwordContainer: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingLeft: 14,
    paddingRight: 12,
  },
  passwordInput: {
    flex: 1,
    height: '100%',
    color: colors.text,
    fontSize: 14,
  },
  passwordToggle: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '600',
    paddingLeft: 8,
  },
  error: {
    color: colors.error,
    fontSize: 12,
    marginTop: 5,
  },
  forgotButton: {
    alignSelf: 'flex-end',
    paddingVertical: 8,
  },
  forgotText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '600',
  },
  primaryButton: {
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 10,
    marginTop: 8,
  },
  primaryButtonText: {
    color: colors.surface,
    fontSize: 14,
    fontWeight: 'bold',
  },
  noAccount: {
    color: colors.secondaryText,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 8,
  },
  secondaryButton: {
    minHeight: 46,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    marginTop: 8,
    paddingHorizontal: 12,
  },
  secondaryButtonText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: 'bold',
  },
  languageButton: {
    alignItems: 'center',
    paddingVertical: 18,
  },
  languageButtonText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '600',
  },
  feedback: {
    fontSize: 12,
    lineHeight: 17,
    textAlign: 'center',
    marginTop: 8,
  },
});