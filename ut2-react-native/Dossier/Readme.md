# Dossier de React Native con Expo — Hoja de respuestas

---

## Práctica 1. Hola mundo

**Captura:** pantalla rosa con «¡Hola mundo! Soy [nombre]».

<img src="image.png" alt="Práctica 1" style="max-width:300px;">

## Práctica 2. Contador con dos botones

**Captura:** contador con borde, fondo y esquinas redondeadas, con los botones de incrementar y decrementar (idealmente con un valor distinto de 0).

<img src="image-1.png" alt="Práctica 2" style="max-width:300px;">

## Práctica 3. `InicioScreen` y estilos separados

**Captura:** el contador funcionando desde `<InicioScreen />`.

<img src="image-3.png" alt="Práctica 3" style="max-width:300px;">

## Práctica 4. Tres cajas

**Captura:** `PrincipalScreen` con el texto «Contenedor Principal» y las tres cajas de 100 × 100 de colores distintos.

<img src="image-2.png" alt="Práctica 4" style="max-width:300px;">

## Práctica 5. Modificar `flex` dinámicamente

**Captura:** las cajas con valores de `flex` distintos y el valor visible en cada una.

```tsx
import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

type Props = { nombre: string; bg?: string };
export default function Caja({ nombre, bg = "green" }: Props) {
  const [valorFlex, setValorFlex] = useState(0);
  return (
    <View style={[styles.caja, { backgroundColor: bg, flex: valorFlex }]}>
      <Text>{nombre}</Text>
      <Button title="Incrementar" onPress={() => setValorFlex((n) => n + 1)} />
      <Button title="Decrementar" onPress={() => setValorFlex((n) => n - 1)} />
    </View>
  );
}
const styles = StyleSheet.create({
  caja: {
    height: 100,
    width: 100,
    justifyContent: "center",
    alignItems: "center",
  },
});
```

<img src="image-4.png" alt="Práctica 5" style="max-width:300px;">

## Práctica 6. Sustituir los botones

**Captura 1:** las cajas con `TouchableHighlight` (+) y `TouchableOpacity` (−).
**Captura 2:** la alerta que aparece al pulsar `flex + 1`.

<img src="image-5.png" alt="Práctica 6a" style="max-width:300px;">
<img src="image-6.png" alt="Práctica 6b" style="max-width:300px;">

## Práctica 7. Nombre y estilos personalizados

**Captura:** cajas A, B y C con nombre visible y al menos una con borde y esquinas redondeadas.

<img src="image-7.png" alt="Práctica 7" style="max-width:300px;">

## Práctica 8. Círculos dinámicos

**Captura 1:** varios círculos de colores en modo `row` + `wrap`.
**Captura 2:** los mismos círculos en modo `column` y/o `nowrap`.
<img src="image-8.png" alt="Práctica 8a" style="max-width:300px;">
<img src="image-9.png" alt="Práctica 8b" style="max-width:300px;">

## Práctica 9. Distribución, alineación e imágenes

**Captura 1:** pantalla con el campo de `justifyContent`, los botones de `alignItems`, las tres imágenes y la alineación activa indicada.
**Captura 2:** otra combinación de valores para comprobar el cambio.
<img src="image-10.png" alt="Práctica 9a" style="max-width:300px;">
<img src="image-11.png" alt="Práctica 9b" style="max-width:300px;">

## Práctica 9.1. Imagen aleatoria

**Captura 1:** una imagen mostrada.
**Captura 2:** otra imagen distinta tras pulsar el botón.
<img src="image-12.png" alt="Práctica 9.1a" style="max-width:300px;">
<img src="image-13.png" alt="Práctica 9.1b" style="max-width:300px;">

## Práctica 10. Calculadora

**Captura:** calculadora con una operación realizada y el resultado en pantalla.
<img src="image-14.png" alt="Práctica 10" style="max-width:300px;">

## Índice de prácticas (`src/app/index.tsx`)

**Captura:** el índice general con los enlaces a las prácticas.
<img src="image-17.png" alt="Índice" style="max-width:300px;">

## Práctica 11. Hook `useCalculadora`

**Captura 1:** el archivo `src/hooks/useCalculadora.ts` en VS Code.
**Captura 2:** la calculadora funcionando con el hook.
<img src="image-15.png" alt="Práctica 11a" style="max-width:300px;">
<img src="image-16.png" alt="Práctica 11b" style="max-width:300px;">

## Práctica 12. Color aleatorio con confirmación

**Captura 1:** la alerta proponiendo un color.
**Captura 2:** el fondo cambiado tras aceptar.
<img src="image-18.png" alt="Práctica 12a" style="max-width:300px;">
<img src="image-19.png" alt="Práctica 12b" style="max-width:300px;">

## Práctica 13. Introducir el color

**Captura 1:** el diálogo `Modal` con el `TextInput`.
**Captura 2:** el fondo cambiado con el color escrito.
<img src="image-20.png" alt="Práctica 13a" style="max-width:300px;">
<img src="image-21.png" alt="Práctica 13b" style="max-width:300px;">

## Práctica 14. Borde activado por Switch

**Captura 1:** Switch desactivado (indicador marrón, sin borde).
**Captura 2:** Switch activado (indicador naranja, borde rojo).
<img src="image-23.png" alt="Práctica 14a" style="max-width:300px;">
<img src="image-22.png" alt="Práctica 14b" style="max-width:300px;">

## Práctica 15. Formulario de persona

**Captura 1:** formulario con nombre, edad y los Switch de casado y jubilado rellenados.
**Captura 2:** el resumen final con los cuatro campos.
<img src="image-24.pn" alt="Práctica 15a" style="max-width:300px;">
<img src="image-25.png" alt="Práctica 15b" style="max-width:300px;">

## Práctica 16. Lista de productos

**Captura:** `FlatList` con cabecera «Lista Productos» centrada, nombre, precio y stock, y colores alternos.
<img src="image-26.png" alt="Práctica 16" style="max-width:300px;">

## Práctica 17. Tarjetas para calcular el IMC

**Captura 1:** varias tarjetas con el IMC calculado.
**Captura 2:** el estado tras eliminar una tarjeta.
<img src="image-28.pn" alt="Práctica 17a" style="max-width:300px;">
<img src="image-29.png" alt="Práctica 17b" style="max-width:300px;">

## Práctica 18. Diario de emociones

**Captura:** varias entradas con fecha, hora con segundos e iconos de `:-)` y `:-(`.
<img src="image-27.png" alt="Práctica 18" style="max-width:300px;">

## Práctica 19. Insertar emoticonos en el texto

**Captura:** iconos sobre el `TextInput` con emoticonos ya añadidos al texto.
<img src="image-30.png" alt="Práctica 19" style="max-width:300px;">

## Práctica 20. Primer Stack

**Captura 1:** `HomeScreen` con la cabecera.
**Captura 2:** la segunda pantalla.
<img src="image-31.png" alt="Práctica 20a" style="max-width:300px;">
<img src="image-32.png" alt="Práctica 20b" style="max-width:300px;">

## Práctica 21. Stack con tres pantallas

**Captura 1:** la primera pantalla con los controles.
**Captura 2:** la tercera pantalla mostrando el `userName` recibido.
<img src="image-33.png" alt="Práctica 21a" style="max-width:300px;">
<img src="image-34.png" alt="Práctica 21b" style="max-width:300px;">

## Práctica 22. Personalizar la cabecera

**Captura:** cabecera con fondo de color, título blanco y centrado con tu nombre y sin botón visual de regreso.
<img src="image-35.png" alt="Práctica 22" style="max-width:300px;">

## Práctica 23. Lista de tareas

**Captura 1:** listado con tareas completadas (tachadas, otro icono) y pendientes.
**Captura 2:** pantalla de creación/edición.
<img src="image-36.png" alt="Práctica 23a" style="max-width:300px;">
<img src="image-37.png" alt="Práctica 23b" style="max-width:300px;">

## Práctica 24. Drawer con tareas y «About»

**Captura 1:** el Drawer abierto con sus opciones.
**Captura 2:** la pantalla de tareas dentro del Stack.
**Captura 3:** `AboutScreen` con tus datos.
<img src="image-39.png" alt="Práctica 24a" style="max-width:300px;">
<img src="image-38.png" alt="Práctica 24b" style="max-width:300px;">
<img src="image-40.png" alt="Práctica 24c" style="max-width:300px;">

## Práctica 25. Personalización y orientación del Drawer

**Captura 1:** Drawer con `drawerContent` personalizado.

<img src="image-41.png" alt="Práctica 25a" style="max-width:300px;">

## Práctica 26. Aplicación de mascotas

**Captura 1:** listado de mascotas.
**Captura 2:** ficha de detalle de una mascota.
<img src="image-42.png" alt="Práctica 26a" style="max-width:300px;">
<img src="image-43.png" alt="Práctica 26b" style="max-width:300px;">

## Práctica 27. Tabs combinadas con Stack

**Captura 1:** las pestañas visibles.
**Captura 2:** un perfil abierto desde una pestaña.
<img src="image-44.png" alt="Práctica 27a" style="max-width:300px;">
<img src="image-45.png" alt="Práctica 27b" style="max-width:300px;">

## Práctica 28. Aplicación Pokémon

**Captura 1:** lista de Pokémon.
**Captura 2:** pantalla de detalle.
**Captura 3:** estado de carga o de error de conexión.
<img src="image-46.png" alt="Práctica 28a" style="max-width:300px;">
<img src="image-47.png" alt="Práctica 28b" style="max-width:300px;">
<img src="image-48.png" alt="Práctica 28c" style="max-width:300px;">

## Práctica 29. Localización del dispositivo

**Captura 1:** solicitud de permiso de ubicación.
**Captura 4:** el panel de ubicación simulada del emulador.
<img src="image-49.png" alt="Práctica 29a" style="max-width:300px;">
<img src="image-50.png" alt="Práctica 29b" style="max-width:300px;">
