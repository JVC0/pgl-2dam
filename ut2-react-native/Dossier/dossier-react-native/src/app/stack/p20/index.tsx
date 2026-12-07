import { router } from "expo-router";
import { Button, View } from "react-native";

export default function HomeScreen() {
    return (
        <View>
            <Button
                title="Ir a detalle"
                onPress={() => router.push("/stack/p20/detalle")}
            />
        </View>
    );
}
