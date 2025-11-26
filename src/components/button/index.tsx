// src/components/Button/index.tsx
import React from 'react';
import { TouchableOpacity, Text, TouchableOpacityProps } from 'react-native'; 
import { styles } from '../button/styles';

interface ButtonProps {
  title: string;
  onPress: () => void;
}

export function ButtonC({ title, onPress, ...rest }: ButtonProps) { 
  return (
    <TouchableOpacity style={styles.button} onPress={onPress} {...rest}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}
