import { useTareas } from "@/app/stack/p23/_layout";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Button, TextInput, View } from "react-native";

export default function Detalle() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { tareas, setTareas } = useTareas();
  const [nuevotexto, setNuevotexto] = useState("");
  return (
    <View>
      <TextInput
        value={nuevotexto}
        onChangeText={setNuevotexto}
        style={{ borderWidth: 1, padding: 8, margin: 10 }}
      />
      <Button
        title="Guardar"
        onPress={() =>
          setTareas((prev) =>
            prev.map((t) =>
              t.id === Number(id) ? { ...t, texto: nuevotexto } : t,
            ),
          )
        }
      />
    </View>
  );
}
