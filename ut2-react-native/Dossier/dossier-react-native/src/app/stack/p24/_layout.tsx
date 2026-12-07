import TareasProvider from "@/app/stack/p23/contex";
import { Drawer } from "expo-router/drawer";
export default function Layout() {
  return (
    <TareasProvider>
      <Drawer>
        <Drawer.Screen
          name="tareas"
          options={{
            title: "Inicio",
            drawerLabel: "Inicio",
          }}
        />
        <Drawer.Screen
          name="about"
          options={{
            title: "Acerca de",
            drawerLabel: "Acerca de",
          }}
        />
      </Drawer>
    </TareasProvider>
  );
}
