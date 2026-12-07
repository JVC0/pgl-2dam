import { Stack } from "expo-router";
export default function Layout() {
    return (
        <Stack>
            <Stack.Screen name="index" options={{ title: "Inicio" }} />
            <Stack.Screen name="segunda" options={{ title: "Segunda" }} />
            <Stack.Screen name="tercera" options={{ title: "Tercera" }} />
        </Stack>
    );
}
