import AntDesign from "@expo/vector-icons/AntDesign";
import Entypo from "@expo/vector-icons/Entypo";
import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";
type DatosDiario = {
  texto: string;
};
export default function DiarioScreenv2() {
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
    const nuevo = { texto: texto.texto + texto.texto };
    setCars([...cards, nuevo]);
  }
  function mostrarIcono(t: string) {
    if (t === "") {
      return <Entypo name="emoji-sad" size={24} color="black" />;
    }
    return <AntDesign name="smile" size={24} color="black" />;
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
            {mostrarIcono(item.texto)}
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
