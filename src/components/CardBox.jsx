import React from "react";
import ResultNums from "./ResultNums";
import InputNums from "./InputNums";

const CardBox = ({
  firstValue,
  secondValue,
  onClick,
  result,
  clearValues,
  resultValue,
  calcPercent,
  deleteLastInput,
}) => {
  return (
    <div className="cardBox">
      <ResultNums
        firstValue={firstValue}
        secondValue={secondValue}
        resultValue={resultValue}
      />

      <div className="calcBtns">
        <InputNums
          textInput={"clear"}
          bgColor="#f22e4c"
          onClick={clearValues}
        />
        <InputNums textInput={"p"} onClick={calcPercent} />
        <InputNums textInput={"%"} onClick={onClick} />
        <InputNums textInput={"/"} onClick={onClick} />
        <InputNums textInput={"7"} onClick={onClick} />
        <InputNums textInput={"8"} onClick={onClick} />
        <InputNums textInput={"9"} onClick={onClick} />
        <InputNums textInput={"*"} onClick={onClick} />
        <InputNums textInput={"4"} onClick={onClick} />
        <InputNums textInput={"5"} onClick={onClick} />
        <InputNums textInput={"6"} onClick={onClick} />
        <InputNums textInput={"-"} onClick={onClick} />
        <InputNums textInput={"1"} onClick={onClick} />
        <InputNums textInput={"2"} onClick={onClick} />
        <InputNums textInput={"3"} onClick={onClick} />
        <InputNums textInput={"+"} onClick={onClick} />
        <InputNums textInput={"0"} onClick={onClick} />
        <InputNums textInput={"."} onClick={onClick} />
        <InputNums textInput={"="} bgColor="#a767ff" onClick={result} />
        <span className="inputNum" onClick={deleteLastInput}>
          &#8592;
        </span>
      </div>
    </div>
  );
};

export default CardBox;
