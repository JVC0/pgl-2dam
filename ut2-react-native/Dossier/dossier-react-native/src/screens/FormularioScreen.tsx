import { useState } from "react";
import { StyleSheet, Switch, Text, TextInput, View } from "react-native";
type DatosPersona = {
  nombre: string;
  edad: string;
  casado: boolean;
  jubilado: boolean;
};
export default function FormularioScreen() {
  const [datos, setDatos] = useState<DatosPersona>({
    nombre: "",
    edad: "",
    casado: false,
    jubilado: false,
  });
  function cambiarCampo<K extends keyof DatosPersona>(
    campo: K,
    valor: DatosPersona[K],
  ) {
    setDatos((actual) => ({ ...actual, [campo]: valor }));
  }
  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Nombre"
        style={styles.textbox}
        value={datos.nombre}
        onChangeText={(v) => cambiarCampo("nombre", v)}
      />
      <TextInput
        placeholder="Edad"
        style={styles.textbox}
        value={datos.edad}
        onChangeText={(v) => cambiarCampo("edad", v)}
      />
      <Text>Jubilado</Text>
      <Switch
        value={datos.jubilado}
        onValueChange={(v) => cambiarCampo("jubilado", v)}
      />
      <Text>Casado</Text>
      <Switch
        value={datos.casado}
        onValueChange={(v) => cambiarCampo("casado", v)}
      />
      <Text>{datos.nombre}</Text>
      <Text>{datos.edad}</Text>
      <Text>Casado: {datos.casado ? "Sí" : "No"}</Text>
      <Text>Jubilado: {datos.jubilado ? "Sí" : "No"}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  borde: { borderWidth: 8, borderColor: "red" },
  textbox: { borderWidth: 2, borderColor: "black", width: 300 },
});
