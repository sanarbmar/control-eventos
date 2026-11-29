import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

/**
 * App de puerta (etapa 0): solo una pantalla de bienvenida.
 * En el MVP aquí va el escáner de QR, el registro manual por cédula
 * y la lista local de asistentes para trabajar sin internet.
 */
export default function App() {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Control de eventos</Text>
      <Text>App de puerta: etapa 0</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 8,
  },
});
