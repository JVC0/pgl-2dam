import { router, useLocalSearchParams } from "expo-router";
import { Button, View, Text } from "react-native";

export default function SegundaScreen() {
    const { userName } = useLocalSearchParams<{ userName?: string }>();
    return (
        <View>
            <Text>Hola, {userName ?? "invitado"}</Text>
            <Button
                title="Ir a tercera"
                onPress={() =>
                    router.push({
                        pathname: "/stack/p21/tercera",
                        params: { userName: "Aquilino" },
                    })
                }
            />
        </View>
    );
}
