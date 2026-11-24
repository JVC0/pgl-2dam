import {
  TouchableOpacity,
  View,
  Text,
  StyleProp,
  ViewStyle,
  StyleSheet,
} from "react-native";


type Props = { simbol: string; bg?: string; style?: StyleProp<ViewStyle>; };
export default function TecladoCalc({ simbol, bg = "green", style }: Props) {
  return (
    <View>
      <TouchableOpacity style={styles.boton}>
        <Text>Pulse para Cambiar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
    boton: {
        height: 90,
        width: 90,
        b
    }

});