import { Link, type Href } from "expo-router";
import { ScrollView, Text } from "react-native";

const TOTAL_PRACTICAS = 40;

const practicas = Array.from({ length: TOTAL_PRACTICAS }, (_, i) => {
  const numero = String(i + 1).padStart(2, "0");
  return { numero, href: `/practica${numero}` as Href };
});

export default function Index() {
  return (
    <ScrollView contentContainerStyle={{ padding: 20, gap: 16 }}>
      <Text>Prácticas de React Native con Expo</Text>
      {practicas.map(({ numero, href }) => (
        <Link key={numero} href={href}>
          Práctica {numero}
        </Link>
      ))}
    </ScrollView>
  );
}
