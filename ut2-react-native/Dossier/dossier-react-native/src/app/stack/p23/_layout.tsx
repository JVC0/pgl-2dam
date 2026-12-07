import { Stack } from "expo-router";
import TareasProvider from "./contex";

export default function Layout() {
  return (
    <TareasProvider>
      <Stack>
        <Stack.Screen name="index" options={{ title: "Index" }} />
        <Stack.Screen name="editar" options={{ title: "editar" }} />
      </Stack>
    </TareasProvider>
  );
}
