import { router } from "expo-router";
import { Button, View } from "react-native";

export default function Practica22() {
    return (
        <View>
            <Button
                title="Ir a detalle"
                onPress={() => router.push("/stack/p22/detalle")}
            />
        </View>
    );
}
