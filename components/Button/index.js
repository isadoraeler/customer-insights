import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import styles from './styles';

export default function AppButton({
  title,
  onPress,
  secondary = false,
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.button, secondary && styles.buttonSecondary]}>
      <Text
        style={[styles.buttonText, secondary && styles.buttonTextSecondary]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}