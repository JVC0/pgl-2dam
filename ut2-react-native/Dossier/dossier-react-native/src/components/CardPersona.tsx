import { Button, StyleSheet, Text, View } from "react-native";
type Props = {
  id: number;
  nombre: string;
  altura: string;
  peso: string;
  onEliminar: () => void;
};

export default function Card({ id, nombre, altura, peso, onEliminar }: Props) {
  function imc(altura: string, peso: string) {
    const num_altura = Number(altura);
    const num_peso = Number(peso);
    if (num_altura === 0) {
      return 0;
    }
    return Math.round((num_peso / num_altura ** 2) * 100) / 100;
  }
  return (
    <View style={styles.card}>
      <Text>{id}</Text>
      <Text>nombre:{nombre}</Text>
      <Text>Altura:{altura}</Text>
      <Text>peso:{peso}</Text>
      <Text>imc:{imc(altura, peso)}</Text>
      <Button title="Eliminar" onPress={onEliminar}></Button>
    </View>
  );
}
const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    width: 300,
    alignItems: "center",
  },
});
