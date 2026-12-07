import { useTareas } from "@/app/stack/p23/contex";
import { router } from "expo-router";
import { Button, FlatList, StyleSheet, Text, View } from "react-native";
export default function Tareas25() {
  const { tareas } = useTareas();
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
              <Text>{item.texto}</Text>
              <Text style={styles.texto}></Text>
              <Button
                title={"ver detalle"}
                onPress={() =>
                  router.push({
                    pathname: "/tabs/p27/tareas/detalle",
                    params: { id: item.id },
                  })
                }
              ></Button>
            </View>
          </View>
        )}
      />
    </View>
  );
}
const styles = StyleSheet.create({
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
});
