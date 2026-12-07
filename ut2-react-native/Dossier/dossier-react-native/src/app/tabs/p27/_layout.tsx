import TareasProvider from "@/app/stack/p23/contex";
import { Tabs } from "expo-router";
export default function Layout() {
  return (
    <TareasProvider>
      <Tabs>
        <Tabs.Screen name="index" options={{ title: "Inicio" }} />
        <Tabs.Screen name="perfil" options={{ title: "Perfil" }} />
        <Tabs.Screen name="tareas" options={{ title: "Tareas" }} />
      </Tabs>
    </TareasProvider>
  );
}
