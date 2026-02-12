import { StyleProp, StyleSheet, Text, TouchableOpacity, ViewStyle } from 'react-native';

interface ButtonProps {
  type: 'primary' | 'outlined' | 'success' | 'danger' | 'warning';
  text: string;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  disabled?: boolean;
  loading?: boolean;
}

export default function Button ({
  type = 'primary',
  text,
  style,
  onPress,
  disabled = false,
  loading = false,
}: ButtonProps) {
  return (
    <TouchableOpacity style={[styles.button, styles[type], style, (disabled || loading) && styles.disabled]} onPress={onPress} disabled={disabled}>
      <Text style={[styles.buttonText, type === 'outlined' && styles.buttonTextOutlined, type === 'primary' && styles.buttonTextPrimary, type === 'warning' && styles.buttonTextWarning]}>
        {loading ? 'Cargando...' : text}
      </Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  button: {
    width: '100%',
    paddingVertical: 12,
    marginTop: 16,
    borderRadius: 24,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  primary: {
    backgroundColor: '#1DB954',
  },
  outlined: {
    backgroundColor: 'transparent',
    borderColor: '#1db954',
  },
  success: {
    backgroundColor: '#1DB954',
  },
  danger: {
    
    backgroundColor: "#a30000ff",
  },
  warning: {
    backgroundColor: '#f1c40f',
  },
  buttonTextOutlined: {
    color: '#5e5e5eff',
  },
  buttonTextPrimary: {
    color: '#000',
  },
  buttonTextWarning: {
    color: '#000000ff',
  },
  disabled: {
    opacity: 0.5,
  },
});