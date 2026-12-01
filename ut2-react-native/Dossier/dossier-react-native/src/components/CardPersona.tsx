import { Text, View } from "react-native";
type Props = { id: number; nombre: string; altura: string; peso: string };

export default function Card({ id, nombre, altura, peso }: Props) {
  function imc(altura: string, peso: string) {
    const num_altura = Number(altura);
    const num_peso = Number(peso);
    if (num_altura === 0) {
      return 0;
    }
    return Math.round((num_peso / num_altura ** 2) * 100) / 100;
  }
  return (
    <View>
      <Text>{id}</Text>
      <Text>{nombre}</Text>
      <Text>{altura}</Text>
      <Text>{peso}</Text>
      <Text>{imc(altura, peso)}</Text>
    </View>
  );
}
