import { router } from "expo-router";
import { Button, View } from "react-native";

export default function PrimeraScreen() {
    return (
        <View>
            <Button
                title="Ir a tercera"
                onPress={() => router.push({ pathname: '/stack/p21/tercera', params: { userName: 'Aquilino' } })}
            />
            <Button
                title="Ir a segunda"
                onPress={() => router.push("/stack/p21/segunda")}
            />
        </View>
    );
}
