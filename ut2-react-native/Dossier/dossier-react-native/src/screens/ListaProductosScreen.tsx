import { FlatList, StyleSheet, Text, View } from "react-native";

export default function ListaProductos() {
  const productos = [
    { id: 1, nombre: "Arroz", precio: 18, stock: 100 },
    { id: 2, nombre: "Tomate", precio: 124, stock: 100 },
    { id: 3, nombre: "Manzana", precio: 52, stock: 100 },
    { id: 4, nombre: "Pasta", precio: 50, stock: 100 },
  ];
  return (
    <View>
      <FlatList
        data={productos}
        renderItem={({ item, index }) => (
          <View
            style={{
              backgroundColor: index % 2 ? "#eee" : "#fff",
            }}
          >
            <View style={styles.container}>
              <Text style={styles.texto}>{item.nombre}</Text>
              <Text style={styles.texto}>{item.precio}</Text>
              <Text style={styles.texto}>{item.stock}</Text>
            </View>
          </View>
        )}
        ListHeaderComponent={<Text style={styles.title}>Lista Productos</Text>}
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
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  texto: {
    margin: 10,
  },
});
