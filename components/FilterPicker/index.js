import React from 'react';
import { Picker } from '@react-native-picker/picker';
import { View } from 'react-native';
import styles from './styles';

export default function FilterPicker({
  selectedValue,
  onValueChange,
  items,
}) {
  return (
    <View style={styles.container}>
      <Picker
        selectedValue={selectedValue}
        onValueChange={onValueChange}
        style={styles.picker}>
        {items.map((item) => (
          <Picker.Item
            key={String(item.value)}
            label={item.label}
            value={item.value}
          />
        ))}
      </Picker>
    </View>
  );
}