import { useState } from "react";
import { Button, Modal, StyleSheet, TextInput, View } from "react-native";

export default function ColorEscrito() {
  const [visible, setVisible] = useState(false);
  const [colorEscrito, setColorEscrito] = useState("lightblue");
  const [fondo, setFondo] = useState("white");
  return (
    <View style={[styles.container, { backgroundColor: fondo }]}>
      <Button title="editar" onPress={() => setVisible(true)} />
      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            padding: 24,
            backgroundColor: "#0008",
          }}
        >
          <View
            style={{ padding: 20, backgroundColor: "white", borderRadius: 12 }}
          >
            <TextInput
              value={colorEscrito}
              onChangeText={setColorEscrito}
              placeholder="Color CSS"
            />
            <Button title="Cancelar" onPress={() => setVisible(false)} />
            <Button
              title="Aceptar"
              onPress={() => {
                setFondo(colorEscrito);
                setVisible(false);
              }}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  texto: { marginTop: 16, fontSize: 16 },
});
