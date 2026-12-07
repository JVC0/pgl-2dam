import TareasProvider from "@/app/stack/p23/contex";
import {
  Drawer,
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
  type DrawerContentComponentProps,
} from "expo-router/drawer";
import { Text, View } from "react-native";
function CustomDrawerContent(props: DrawerContentComponentProps) {
  return (
    <DrawerContentScrollView {...props}>
      <View
        style={{
          padding: 16,
          borderBottomWidth: 1,
          borderBottomColor: "#ccc",
          marginBottom: 8,
        }}
      >
        <Text style={{ fontSize: 22, fontWeight: "bold", color: "#0b776a" }}>
          Mis Tareas
        </Text>
        <Text style={{ color: "#555" }}>Práctica 25</Text>
      </View>

      <DrawerItemList {...props} />

      <DrawerItem
        label="Cerrar menú"
        onPress={() => props.navigation.closeDrawer()}
      />
    </DrawerContentScrollView>
  );
}

export default function Layout() {
  return (
    <TareasProvider>
      <Drawer
        drawerContent={(props) => <CustomDrawerContent {...props} />}
        screenOptions={{
          drawerStyle: { width: 250, backgroundColor: "#f3f8f7" },
          drawerActiveTintColor: "#0b776a",
          headerTintColor: "#fff",
          headerStyle: { backgroundColor: "#0b776a" },
        }}
      >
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
