import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';

export default StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 32,
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
    marginBottom: 28,
  },
  backButtonText: {
    color: colors.text,
    fontSize: 14,
  },
  heading: {
    marginBottom: 22,
  },
  eyebrow: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: 'bold',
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
    marginBottom: 14,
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
  success: {
    color: colors.success,
    fontSize: 13,
    lineHeight: 18,
    textAlign: 'center',
    marginTop: 10,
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
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  loginHint: {
    color: colors.secondaryText,
    fontSize: 12,
  },
  loginLink: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: 'bold',
  },
});
