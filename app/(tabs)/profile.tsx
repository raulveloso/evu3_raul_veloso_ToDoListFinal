import { useAuth } from '@/components/context/auth-context';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function ProfileScreen() {
  const {user, logout} = useAuth();
  const router = useRouter();
  const handleLogout = () => {
    logout();
    router.replace('/login');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Hola!</Text>
      <Text style={styles.text}>{user?.email || 'User'}</Text>
      <Pressable style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Cerrar Sesión</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    marginTop: 20,
    padding: 10,
    backgroundColor: '#ab0808ff',
    borderRadius: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
    bottom: 150,
    position: 'absolute',
  },
  headerText: {
    fontSize: 30,
    color: '#000000ff',
    fontWeight: 'bold',
  },
  text: {
    fontSize: 20,
    color: '#000000ff',
    fontWeight: 'bold',
  }, 
  buttonText: {
    color: '#ffffffff',
    fontWeight: 'bold',
  }, 
});
