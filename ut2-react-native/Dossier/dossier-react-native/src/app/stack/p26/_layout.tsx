import TareasProvider from "@/app/stack/p23/contex";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import {
  Drawer,
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
  type DrawerContentComponentProps,
} from "expo-router/drawer";
import { Image, Text, View } from "react-native";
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
        <Image
          source={require("../../../../assets/expo.icon/Assets/pixel-penguin-svgrepo-com.png")}
          style={{
            width: 80,
            height: 80,
            alignSelf: "center",
            backgroundColor: "gray",
            borderRadius: 200,
          }}
        />
        <Text style={{ color: "#555", alignSelf: "center" }}>Práctica 25</Text>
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
          name="index"
          options={{
            title: "Gatos",
            drawerLabel: "Gatos",
            drawerIcon: () => (
              <FontAwesome5 name="cat" size={24} color="black" />
            ),
          }}
        />
        <Drawer.Screen
          name="detalle"
          options={{
            title: "Perros",
            drawerLabel: "Perros",
            drawerIcon: () => (
              <FontAwesome6 name="dog" size={24} color="black" />
            ),
          }}
        />
      </Drawer>
    </TareasProvider>
  );
}
