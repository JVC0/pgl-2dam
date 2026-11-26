import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Caculadora() {
  const [firstValue, setFirstValue] = useState("");
  const [displayValue, setDisplayValue] = useState("0");
  const [operator, setOperator] = useState("");

  function calcvalue() {
    const num1 = parseFloat(firstValue.replace("(-", "-"));
    const num2 = parseFloat(displayValue.replace("(-", "-"));
    let result = num2;

    switch (operator) {
      case "+":
        result = num1 + num2;
        break;
      case "-":
        result = num1 - num2;
        break;
      case "X":
        result = num1 * num2;
        break;
      case "/":
        if (num2 === 0) {
          setDisplayValue("0");
          setFirstValue("");
          setOperator("");
          return;
        }
        result = num1 / num2;
        break;
      case "%":
        result = num1 / 100;
        break;
      default:
        result = num2;
    }

    setDisplayValue(String(result));
    setFirstValue("");
    setOperator("");
  }

  const handlconvertsign = (op?: string) => {
    if (op) {
      if (op === "%") {
        const current = parseFloat(displayValue.replace("(-", "-"));
        setDisplayValue(String(current / 100));
        return;
      }
      setFirstValue(displayValue);
      setOperator(op);
      setDisplayValue("0");
      return;
    }

    if (displayValue === "0") {
      setDisplayValue("(-");
    } else if (displayValue === "(-") {
      setDisplayValue("0");
    } else if (displayValue.startsWith("(-")) {
      setDisplayValue(displayValue.slice(2));
    } else if (displayValue.startsWith("-")) {
      setDisplayValue(displayValue.slice(1));
    } else {
      setDisplayValue("(-" + displayValue);
    }
  };

  const handleNumberInput = (num: string) => {
    if (num === "." && displayValue.includes(".")) return;

    if (displayValue === "0" && num !== ".") {
      setDisplayValue(num);
    } else if (displayValue === "(-" && num === ".") {
      setDisplayValue("(-0.");
    } else {
      setDisplayValue(displayValue + num);
    }
  };

  return (
    <View style={styles.pantalla}>
      <View>
        <Text style={styles.texto}>{displayValue}</Text>
      </View>

      <View style={styles.teclado}>
        <TouchableOpacity
          style={[styles.boton, { backgroundColor: "#9f9f9f" }]}
          onPress={() => {
            setFirstValue("");
            setDisplayValue("0");
            setOperator("");
          }}
        >
          <Text style={styles.textoBoton}>AC</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.boton, { backgroundColor: "#9f9f9f" }]}
          onPress={() => handlconvertsign()}
        >
          <Text style={styles.textoBoton}>+/-</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.boton, { backgroundColor: "#9f9f9f" }]}
          onPress={() => handlconvertsign("%")}
        >
          <Text style={styles.textoBoton}>%</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.boton, { backgroundColor: "#f19b01" }]}
          onPress={() => handlconvertsign("/")}
        >
          <Text style={styles.textoBoton}>/</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.teclado}>
        <TouchableOpacity
          style={[styles.boton, { backgroundColor: "#323232" }]}
          onPress={() => handleNumberInput("7")}
        >
          <Text style={styles.textoBoton}>7</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.boton, { backgroundColor: "#323232" }]}
          onPress={() => handleNumberInput("8")}
        >
          <Text style={styles.textoBoton}>8</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.boton, { backgroundColor: "#323232" }]}
          onPress={() => handleNumberInput("9")}
        >
          <Text style={styles.textoBoton}>9</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.boton, { backgroundColor: "#f19b01" }]}
          onPress={() => handlconvertsign("X")}
        >
          <Text style={styles.textoBoton}>X</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.teclado}>
        <TouchableOpacity
          style={[styles.boton, { backgroundColor: "#323232" }]}
          onPress={() => handleNumberInput("4")}
        >
          <Text style={styles.textoBoton}>4</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.boton, { backgroundColor: "#323232" }]}
          onPress={() => handleNumberInput("5")}
        >
          <Text style={styles.textoBoton}>5</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.boton, { backgroundColor: "#323232" }]}
          onPress={() => handleNumberInput("6")}
        >
          <Text style={styles.textoBoton}>6</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.boton, { backgroundColor: "#f19b01" }]}
          onPress={() => handlconvertsign("-")}
        >
          <Text style={styles.textoBoton}>-</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.teclado}>
        <TouchableOpacity
          style={[styles.boton, { backgroundColor: "#323232" }]}
          onPress={() => handleNumberInput("1")}
        >
          <Text style={styles.textoBoton}>1</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.boton, { backgroundColor: "#323232" }]}
          onPress={() => handleNumberInput("2")}
        >
          <Text style={styles.textoBoton}>2</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.boton, { backgroundColor: "#323232" }]}
          onPress={() => handleNumberInput("3")}
        >
          <Text style={styles.textoBoton}>3</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.boton, { backgroundColor: "#f19b01" }]}
          onPress={() => handlconvertsign("+")}
        >
          <Text style={styles.textoBoton}>+</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.teclado}>
        <TouchableOpacity
          style={[styles.boton, { backgroundColor: "#323232", width: 180 }]}
          onPress={() => handleNumberInput("0")}
        >
          <Text style={styles.textoBoton}>0</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.boton, { backgroundColor: "#323232" }]}
          onPress={() => handleNumberInput(".")}
        >
          <Text style={styles.textoBoton}>.</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.boton, { backgroundColor: "#f19b01" }]}
          onPress={calcvalue}
        >
          <Text style={styles.textoBoton}>=</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  teclado: {
    flexDirection: "row",
  },
  texto: {
    marginTop: 250,
    fontSize: 70,
    color: "white",
  },
  textoBoton: {
    fontSize: 35,
    color: "white",
  },
  pantalla: {
    backgroundColor: "black",
  },
  boton: {
    height: 90,
    width: 90,
    borderWidth: 1,
    borderRadius: 100,
    alignItems: "center",
    justifyContent: "center",
  },
});
