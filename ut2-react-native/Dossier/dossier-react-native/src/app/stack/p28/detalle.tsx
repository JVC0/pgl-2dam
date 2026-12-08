import Pokemon, { cargarPokemon } from "@/api/pokemon";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";

export default function Detalle() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { id } = useLocalSearchParams<{ id?: string }>();
  const [pokemon, setPokemon] = useState<Pokemon>();
  useEffect(() => {
    async function cargar() {
      try {
        const datos = await cargarPokemon();
        setPokemons(datos);
        setPokemon(pokemons[Number(id) - 1]);
      } catch (e) {
        setError("No se pudieron cargar los Pokémon. Revisa tu conexión.");
      } finally {
        setCargando(false);
      }
    }
    cargar();
  }, [id, pokemons]);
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
      <Image source={{ uri: pokemon?.pkm_front }} style={styles.img} />
      <Text>{pokemon?.name}</Text>
      <Text>Weight:{pokemon?.pkm_peso}</Text>
      <Text>Type:{pokemon?.pkm_tipo}</Text>
      <Text>Sprites</Text>
      <View style={styles.sprites}>
        <Image source={{ uri: pokemon?.pkm_back }} style={styles.sprite} />
        <Image source={{ uri: pokemon?.pkm_back }} style={styles.sprite} />
        <Image source={{ uri: pokemon?.pkm_sback }} style={styles.sprite} />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  img: {
    width: 200,
    height: 200,
    alignSelf: "center",
  },
  sprites: {
    flexDirection: "row",
  },
  sprite: {
    width: 150,
    height: 150,
  },
});
