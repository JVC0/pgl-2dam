import { router } from "expo-router";
import { Button, View } from "react-native";

export default function Tareas27() {
  return (
    <View>
      <Button
        title="TAREA"
        onPress={() =>
          router.push({
            pathname: "/tabs/p27/tareas",
          })
        }
      />
    </View>
  );
}
