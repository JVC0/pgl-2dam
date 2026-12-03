import Card from "@/components/CardPersona";
import { useState } from "react";
import { Button, TextInput, View } from "react-native";
type DatosPersona = {
  nombre: string;
  altura: string;
  peso: string;
};
export default function CardScreen() {
  const [datos, setDatos] = useState<DatosPersona>({
    nombre: "",
    altura: "",
    peso: "",
  });
  const [cards, setCars] = useState<DatosPersona[]>([]);

  function cambiarCampo<K extends keyof DatosPersona>(
    campo: K,
    valor: DatosPersona[K],
  ) {
    setDatos((actual) => ({ ...actual, [campo]: valor }));
  }
  function addCard() {
    setCars([...cards, datos]);
  }
  return (
    <View>
      <TextInput
        placeholder="Nombre"
        value={datos.nombre}
        onChangeText={(v) => cambiarCampo("nombre", v)}
      />
      <TextInput
        placeholder="Altura"
        value={datos.altura}
        onChangeText={(v) => cambiarCampo("altura", v)}
      />
      <TextInput
        placeholder="Peso"
        value={datos.peso}
        onChangeText={(v) => cambiarCampo("peso", v)}
      />
      <Button title={""} onPress={addCard}></Button>
      <View>
        {cards.map((item, index) => (
          <Card
            key={index}
            id={index + 1}
            nombre={item.nombre}
            altura={item.altura}
            peso={item.peso}
            onEliminar={() => setCars(cards.filter((_, i) => i !== index))}
          />
        ))}
      </View>
    </View>
  );
}
