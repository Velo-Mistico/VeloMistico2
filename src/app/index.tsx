import { View, Text, TouchableOpacity, StyleSheet, Linking, Alert } from 'react-native';

export default function HomeScreen() {
  const apriMail = async () => {
    const email = 'volanimastudio@gmail.com';
    const subject = 'Richiesta consulto VelerMistico';
    const body = 'Ciao, vorrei una lettura delle carte.%0A%0A--%0ABASE (EUR 3)%0A--';
    const url = `mailto:${email}?subject=${subject}&body=${body}`;
    
    const canOpen = await Linking.canOpenURL(url);
    if (canOpen) {
      await Linking.openURL(url);
    } else {
      Alert.alert('Errore', 'Installa Gmail o app di posta');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>VelerMistico 🔮</Text>
      <TouchableOpacity style={styles.button} onPress={apriMail}>
        <Text style={styles.buttonText}>Ricevi la tua lettura</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0b1020' },
  title: { fontSize: 28, color: '#fff', marginBottom: 30, fontWeight: 'bold' },
  button: { backgroundColor: '#4ade80', paddingVertical: 16, paddingHorizontal: 24, borderRadius: 12 },
  buttonText: { color: '#0b1020', fontSize: 18, fontWeight: 'bold' }
});
