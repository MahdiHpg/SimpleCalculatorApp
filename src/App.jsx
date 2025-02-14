import { useEffect, useState } from "react";
import "./App.css";
import CardBox from "./components/CardBox";

function App() {
  const [firstValue, setFirstValue] = useState("");
  const [operator, setOperator] = useState(null);
  const [secondValue, setSecondValue] = useState("");
  const [resultValue, setResultValue] = useState(null);
  // console.log(
  //   "firstValue: " +
  //     firstValue +
  //     " , " +
  //     operator +
  //     " , secondValue: " +
  //     secondValue
  // );

  /*  useEffect(() => {
    console.log("Result Value Updated:", resultValue);
  }, [resultValue]); */

  const onClickHandle = (e) => {
    let value = e.target.value;
    if (
      value === "+" ||
      value === "-" ||
      value === "*" ||
      value === "/" ||
      value === "p" ||
      value === "%"
    ) {
      setOperator(value);
    } else {
      if (!operator) {
        setFirstValue((preValue) => preValue + value);
      } else {
        setSecondValue((preValue) => preValue + value);
      }
    }
  };

  // ? calculate results
  const calculateResult = () => {
    const num1 = parseFloat(firstValue);
    const num2 = parseFloat(secondValue);
    // console.log("num1: " + num1 + " num2: " + num2);

    if (operator === "+") {
      return setResultValue(num1 + num2);
    } else if (operator === "-") {
      return setResultValue(num1 - num2);
    } else if (operator === "*") {
      return setResultValue(num1 * num2);
    } else if (operator === "/") {
      return setResultValue(num1 / num2);
    } else if (operator === "%") {
      calcRemainder();
    }

    // if (resultValue === "Infinity") {

    // }
  };

  // ? clear all states
  const clearValues = () => {
    setFirstValue("");
    setSecondValue("");
    setOperator(null);
    setResultValue("");
  };

  // ? calculate percent
  const calcPercent = () => {
    // console.log(firstValue);
    setResultValue(firstValue / 100);
  };

  // ? calculate %
  const calcRemainder = () => {
    const remainder = firstValue % secondValue;
    setResultValue(remainder);
  };

  const deleteLastInput = () => {
    if (!operator) {
      setFirstValue((preValue) => preValue.slice(0, -1));
    } else {
      setSecondValue((preValue) => preValue.slice(0, -1));
    }
  };

  return (
    <div className="container">
      <CardBox
        onClick={onClickHandle}
        firstValue={firstValue}
        secondValue={secondValue}
        result={calculateResult}
        clearValues={clearValues}
        resultValue={resultValue}
        calcPercent={calcPercent}
        deleteLastInput={deleteLastInput}
      />
    </div>
  );
}

export default App;
