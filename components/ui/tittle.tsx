import { ReactNode } from "react";
import { StyleProp, StyleSheet, Text, TextStyle } from "react-native";

interface TittleProps {
  style?: StyleProp<TextStyle>;
  children: ReactNode;
}

export default function Tittle({ style, children }: TittleProps) {
  return (
    <Text style={[styles.tittle, style]}>
      {children}
    </Text>
  )
}

const styles = StyleSheet.create({
  tittle: {
    fontSize: 30,
    marginBottom: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    alignContent: 'center',
  },
});