import { useState } from "react";
import { StyleSheet, Switch, View } from "react-native";

export default function SwitchScreen() {
  const [activo, setactivo] = useState(false);

  return (
    <View style={[styles.container, activo && styles.borde]}>
      <Switch
        value={activo}
        onValueChange={setactivo}
        thumbColor={activo ? "orange" : "brown"}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  borde: { borderWidth: 8, borderColor: "red" },
  texto: { marginTop: 16, fontSize: 16 },
});
