import { useState } from "react";
import { Button, Text, TextInput, View, Image } from "react-native";

type alignItems = "flex-start" | "center" | "flex-end" | "stretch";
export default function Parte9() {
    const [alineacion, setAlineacion] = useState<alignItems>("center");
    const imagenes = [
        {
            nombre: "bat",
            source: require("../../assets/expo.icon/Assets/pixel-bat-svgrepo-com.png"),
        },
        {
            nombre: "chick",
            source: require("../../assets/expo.icon/Assets/pixel-chick-svgrepo-com.png"),
        },
        {
            nombre: "koala",
            source: require("../../assets/expo.icon/Assets/pixel-koala-svgrepo-com.png"),
        },
        {
            nombre: "panda",
            source: require("../../assets/expo.icon/Assets/pixel-panda-svgrepo-com.png"),
        },
        {
            nombre: "penguin",
            source: require("../../assets/expo.icon/Assets/pixel-penguin-svgrepo-com.png"),
        },
    ];
    const [random, setRandom] = useState<number[]>([
        Math.floor(Math.random() * imagenes.length),
        Math.floor(Math.random() * imagenes.length),
        Math.floor(Math.random() * imagenes.length),
    ]);
    function newpicture() {
        setRandom([
            Math.floor(Math.random() * imagenes.length),
            Math.floor(Math.random() * imagenes.length),
            Math.floor(Math.random() * imagenes.length),
        ]);
    }
    
    return (
        <View>
            <TextInput
                placeholder="center, space-around..."
                value={alineacion}
                onChangeText={(texto) => setAlineacion(texto as alignItems)}
            />
            <Button
                title="flex-start"
                onPress={() => setAlineacion("flex-start")}
            ></Button>
            <Button
                title="center"
                onPress={() => setAlineacion("center")}
            ></Button>
            <Button
                title="flex-endflex-end"
                onPress={() => setAlineacion("flex-end")}
            ></Button>
            <Button
                title="stretch"
                onPress={() => setAlineacion("stretch")}
            ></Button>
            <Button title="random pic" onPress={newpicture}></Button>
            <View
                style={{
                    flex: 1,
                    flexDirection: "column",
                    justifyContent: "space-around",
                    alignItems: alineacion,
                    flexWrap: "nowrap",
                }}
            >
                <Image
                    source={imagenes[random[1]].source}
                    style={{ width: 80, height: 80 }}
                />
                <Image
                    source={imagenes[random[2]].source}
                    style={{ width: 80, height: 80 }}
                />
                <Image
                    source={imagenes[random[0]].source}
                    style={{ width: 80, height: 80 }}
                />
            </View>
        </View>
    );
}
