import { router, useLocalSearchParams } from "expo-router";
import { Button, View, Text } from "react-native";

export default function TerceraScreen() {
     const { userName } = useLocalSearchParams<{ userName?: string }>();
    return (
        <View>
            <Text>Hola, {userName ?? "invitado"}</Text>
            <Button title="Volver" onPress={() => router.back()} />
        </View>
    );
}
