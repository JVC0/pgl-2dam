import { Stack } from "expo-router";
export default function Layout() {
    return (
        <Stack>
            <Stack.Screen
                name="detalle"
                options={{
                    title: "Joseph",
                    headerTitleAlign: "center",
                    headerStyle: { backgroundColor: "#216c76" },
                    headerTintColor: "#ff2222",
                    headerBackVisible: false,
                }}
            />
            <Stack.Screen name="index" options={{ title: "Index" }} />
        </Stack>
    );
}
