import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  field: {
    marginBottom: 9,
  },
  label: {
    color: '#1F2937',
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 4,
  },
  input: {
    minHeight: 40,
    paddingHorizontal: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 9,
    color: '#1F2937',
    fontSize: 13,
  },
  inputError: {
    borderColor: '#EF4444',
  },
  error: {
    color: '#EF4444',
    fontSize: 11,
    marginTop: 3,
  },
  feedbackError: {
    color: '#EF4444',
    fontSize: 13,
    marginBottom: 8,
  },
  feedbackSuccess: {
    color: '#22C55E',
    fontSize: 13,
    marginBottom: 8,
  },
});