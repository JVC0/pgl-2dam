import { Fontisto } from "@expo/vector-icons";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { router } from "expo-router";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useTareas } from "./_layout";
export default function Todo() {
  const { tareas, setTareas } = useTareas();
  return (
    <View>
      <FlatList
        data={tareas}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => (
          <View
            style={{
              backgroundColor: index % 2 ? "#eee" : "#fff",
            }}
          >
            <View style={styles.container}>
              <Pressable
                onPress={() =>
                  setTareas((prev) =>
                    prev.map((t) =>
                      t.id === item.id
                        ? { ...t, completada: !t.completada }
                        : t,
                    ),
                  )
                }
              >
                <Fontisto
                  name={
                    item.completada ? "checkbox-active" : "checkbox-passive"
                  }
                  size={24}
                  color="black"
                />
              </Pressable>
              <Text style={[, item.completada ? styles.tachado : styles.texto]}>
                {item.texto}
              </Text>
              <Text style={styles.texto}>
                <Pressable
                  onPress={() =>
                    router.push({
                      pathname: "/stack/p23/editar",
                      params: { id: item.id },
                    })
                  }
                >
                  <FontAwesome5 name="pencil-alt" size={24} color="black" />
                </Pressable>
                <Pressable
                  onPress={() =>
                    setTareas(tareas.filter((_, i) => i !== index))
                  }
                >
                  <FontAwesome name="trash" size={24} color="black" />
                </Pressable>
              </Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  title: {
    alignSelf: "center",
    fontSize: 30,
  },
  container: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
    flexDirection: "row",
    marginLeft: 10,
  },
  texto: {
    margin: 10,
  },
  tachado: {
    textDecorationLine: "line-through",
  },
});
