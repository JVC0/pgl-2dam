import { useState } from "react";

export default function useCalculadora() {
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
  function limpiar() {
    setFirstValue("");
    setDisplayValue("0");
    setOperator("");
  }

  return {
    limpiar,
    setDisplayValue,
    setFirstValue,
    displayValue,
    setOperator,
    calcvalue,
    handlconvertsign,
    handleNumberInput,
  };
}
