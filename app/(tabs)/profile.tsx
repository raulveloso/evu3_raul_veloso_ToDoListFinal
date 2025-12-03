import { useAuth } from '@/components/context/auth-context';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function ProfileScreen() {
  const {user, logout} = useAuth();
  const handleLogout = () => {
    logout();
    router.replace('/login');
  }
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Hola {user?.name}</Text>
      <Pressable style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Logout</Text>
      </Pressable>
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    marginTop: 20,
    padding: 10,
    backgroundColor: '#086dabff',
    borderRadius: 5,
  },
  headerText: {
    fontSize: 30,
    color: '#000000ff',
    fontWeight: 'bold',
  },
  text: {
    marginTop: 10,
    color: '#000000ff',
    fontWeight: 'bold',
  }, 
  buttonText: {
    color: '#000000ff',
    fontWeight: 'bold',
  }, 
});
