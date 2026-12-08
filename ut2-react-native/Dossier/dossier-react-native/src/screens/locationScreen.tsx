import type { LocationObject } from "expo-location";
import * as Location from "expo-location";
import { useState } from "react";
import { Alert, Button, Text, View } from "react-native";

export default function LocationScreen() {
  const [ubicacion, setubicacion] = useState<LocationObject | null>(null);
  const [permisostexto, setPermisostexto] = useState("No tienes permisos");
  const [permisos, setPermisos] = useState(false);

  async function leerUbicacion() {
    if (permisos) {
      try {
        const posicion = await Location.getCurrentPositionAsync({});
        setubicacion(posicion);
      } catch (error) {
        Alert.alert("Error al obtener localizacion");
      }
    }
  }
  async function Obternerpermisos() {
    const permiso = await Location.requestForegroundPermissionsAsync();
    if (permiso.status === "granted") {
      setPermisos(true);
      setPermisostexto("Tienes permisos");
    }
  }

  return (
    <View>
      <Text>{permisostexto}</Text>
      <Text>
        {ubicacion == null
          ? "sin ubicacion"
          : `Latitud: ${ubicacion.coords.latitude}, Longitud: ${ubicacion.coords.longitude}`}
      </Text>
      <Button onPress={Obternerpermisos} title={"Solicitar permiso"} />
      <Button onPress={leerUbicacion} title={"Obtener cordenadas"} />
    </View>
  );
}
