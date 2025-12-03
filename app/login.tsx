import { useAuth } from "@/components/context/auth-context";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function LoginScreen() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const {login} = useAuth();

  const handleUsernameChange = (text: string) => {
    setUsername(text);
  }

  const handlePasswordChange = (text: string) => {
    setPassword(text);
  }

  const handleLogin = () => {
    try{
      login(username, password);
      router.replace("/(tabs)");
    } catch (error) {
      Alert.alert("Error de autenticación", (error as Error).message);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        
        <Text style={styles.title}>Iniciar sesión</Text>
        
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Usuario</Text>
          <TextInput
            style={styles.input}
            placeholder="user@example.com"
            placeholderTextColor="#9a9a9a"
            keyboardType="email-address"
            autoCorrect={false}
            onChangeText={handleUsernameChange}
          />
        </View>
        
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Contraseña</Text>
          <TextInput
            style={styles.input}
            placeholder="********"
            placeholderTextColor="#9a9a9a"
            secureTextEntry
            autoCorrect={false}
            onChangeText={handlePasswordChange}
          />
        </View>

        <Pressable style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Iniciar sesión</Text>
        </Pressable>
        
        <Text style={styles.link}>¿No tienes cuenta? Regístrate</Text>
      
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#646464e3',
    alignItems: 'center',
    justifyContent: 'center'
  },
  card: {
    width: '80%',
    maxWidth: 420,
    backgroundColor: '#0f0f0f',
    padding: 24,
    borderRadius: 12,
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1DB954',
    marginBottom: 20,
    alignSelf: 'center',
    width: '100%',
    textAlign: 'center',
  },
  inputContainer: {
    width: '100%',
    marginBottom: 12,
  },
  label: {
    color: '#b3b3b3',
    marginBottom: 6,
    fontSize: 13,
  },
  input: {
    width: '100%',
    height: 48,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(255,255,255,0.04)',
    color: '#fff',
    borderRadius: 8,
    borderWidth: 0,
  },
  button: {
    marginTop: 16,
    backgroundColor: '#1DB954',
    paddingVertical: 12,
    borderRadius: 24,
    alignItems: 'center',
    width: '100%',
  },
  buttonText: {
    color: '#000',
    fontWeight: '700',
  },
  link: {
    color: '#b3b3b3',
    marginTop: 14,
    alignSelf: 'center',
    width: '100%',
    textAlign: 'center',
  },
  text: {
    color: 'white',
    fontWeight: 'bold',
  },
});