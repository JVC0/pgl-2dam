import Card from "@/components/CardPersona";
import { useState } from "react";
import { Button, TextInput, View } from "react-native";
type DatosPersona = {
  nombre: string;
  altura: string;
  peso: string;
};
export default function CardScreen() {
  const [cardid, setcardid] = useState(0);
  const [datos, setDatos] = useState<DatosPersona>({
    nombre: "",
    altura: "",
    peso: "",
  });
  function nextid() {
    setcardid(cardid + 1);
  }
  function cambiarCampo<K extends keyof DatosPersona>(
    campo: K,
    valor: DatosPersona[K],
  ) {
    setDatos((actual) => ({ ...actual, [campo]: valor }));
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
      <Button title={""}></Button>
      <Card
        id={cardid}
        nombre={"datos.nombre"}
        altura={datos.altura}
        peso={datos.peso}
      ></Card>
    </View>
  );
}
