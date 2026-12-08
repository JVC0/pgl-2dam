import Pokemon, { cargarPokemon } from "@/api/pokemon";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Button, FlatList, Image, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    async function cargar() {
      try {
        const datos = await cargarPokemon();
        setPokemons(datos);
      } catch (e) {
        setError("No se pudieron cargar los Pokémon. Revisa tu conexión.");
      } finally {
        setCargando(false);
      }
    }
    cargar();
  }, []);
  if (cargando) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Cargando Pokémon...</Text>
      </View>
    );
  }
  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>{error}</Text>
      </View>
    );
  }
  return (
    <View>
      <FlatList
        data={pokemons}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => (
          <View>
            <Image source={{ uri: item.pkm_front }} style={styles.img} />
            <Button
              title={"Ver detalle"}
              onPress={() =>
                router.push({
                  pathname: "/stack/p28/detalle",
                  params: { id: item.id },
                })
              }
            />
          </View>
        )}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  img: {
    width: 100,
    height: 100,
    alignSelf: "center",
  },
});
