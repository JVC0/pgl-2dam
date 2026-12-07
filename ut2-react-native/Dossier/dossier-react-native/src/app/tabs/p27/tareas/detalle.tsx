import { useTareas } from "@/app/stack/p23/contex";
import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function Detalle() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { tareas } = useTareas();
  const tarea = tareas.find((t) => t.id === Number(id));
  return (
    <View>
      <Text>{tarea?.id}</Text>
      <Text>{tarea?.texto}</Text>
      <Text>{tarea?.completada}</Text>
    </View>
  );
}
