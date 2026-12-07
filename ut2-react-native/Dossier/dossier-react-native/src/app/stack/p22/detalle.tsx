import { router } from "expo-router";
import { Button, View } from "react-native";

export default function Detalle() {
    return (
        <View>
            <Button title="Volver" onPress={() => router.back()} />
        </View>
    );
}
