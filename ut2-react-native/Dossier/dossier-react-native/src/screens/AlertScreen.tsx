import { useState } from "react";
import { Alert, Button, StyleSheet, Text, View } from "react-native";

const COLOR_OPTIONS = ["blue", "green", "orange", "purple", "red"];

export default function AlertScreen() {
  const [fondo, setFondo] = useState("white");

  function cambiarColor() {
    const color =
      COLOR_OPTIONS[Math.floor(Math.random() * COLOR_OPTIONS.length)];

    Alert.alert("Cambiar color", `¿Aplicar el nuevo fondo: ${color}?`, [
      { text: "Cancelar", style: "cancel" },
      { text: "Aceptar", onPress: () => setFondo(color) },
    ]);
  }

  return (
    <View style={[styles.container, { backgroundColor: fondo }]}>
      <Button title="Cambiar de color" onPress={cambiarColor} />
      <Text style={styles.texto}>Fondo actual: {fondo}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  texto: { marginTop: 16, fontSize: 16 },
});
