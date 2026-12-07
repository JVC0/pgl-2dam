import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";
import { useTareas } from "../../p23/contex";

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
