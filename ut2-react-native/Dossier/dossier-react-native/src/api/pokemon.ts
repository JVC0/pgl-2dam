import axios from "axios";

export async function cargarPokemon() {
  const pokemons = [];
  for (let index = 1; index <= 151; index++) {
    const respuesta = await axios.get(
      `https://pokeapi.co/api/v2/pokemon/${index}`,
    );
    pokemons.push(new Pokemon(respuesta.data));
  }
  return pokemons;
}
export default class Pokemon {
  id: number;
  name: string;
  pkm_front: string;
  pkm_tipo: string;
  pkm_peso: number;
  pkm_sback: string;
  pkm_back: string;

  constructor(data: any) {
    this.id = data.id;
    this.name = data.name;
    this.pkm_front = data.sprites.front_default;
    this.pkm_tipo = data.types[0]?.type.name || "";
    this.pkm_peso = data.weight;
    this.pkm_sback = data.sprites.back_shiny;
    this.pkm_back = data.sprites.back_default;
  }
}
