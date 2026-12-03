import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";
type DatosDiario = {
  texto: string;
};
export default function DiarioScreen() {
  const [texto, setTexto] = useState<DatosDiario>({
    texto: "",
  });
  const [cards, setCars] = useState<DatosDiario[]>([]);

  function cambiarCampo<K extends keyof DatosDiario>(
    campo: K,
    valor: DatosDiario[K],
  ) {
    setTexto((actual) => ({ ...actual, [campo]: valor }));
  }
  function addCard() {
    const nuevo = { texto: texto.texto + (texto.texto ? ":-)" : ":-(") };
    setCars([...cards, nuevo]);
  }
  return (
    <View>
      <TextInput
        placeholder="Nombre"
        value={texto.texto}
        onChangeText={(v) => cambiarCampo("texto", v)}
      />

      <Button title={""} onPress={addCard}></Button>
      <View>
        {cards.map((item, index) => (
          <View key={index} style={styles.box}>
            <Text style={styles.texto}>{item.texto}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  box: {
    backgroundColor: "gray",
    margin: 10,
  },
  texto: {
    fontSize: 50,
  },
});
