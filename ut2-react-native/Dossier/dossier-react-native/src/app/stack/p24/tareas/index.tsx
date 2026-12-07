import { router } from "expo-router";
import { Button, FlatList, StyleSheet, Text, View } from "react-native";
import { useTareas } from "../../p23/contex";
export default function Tareas24() {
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
                    pathname: "/stack/p24/tareas/detalle",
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
