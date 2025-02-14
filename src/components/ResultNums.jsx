import React from "react";

const ResultNums = ({ firstValue, secondValue, resultValue }) => {
  let finallyResult = resultValue
    ? resultValue
    : resultValue === 0
    ? 0
    : secondValue !== ""
    ? secondValue
    : firstValue;

  return <div className="resultNums">{finallyResult}</div>;
};

export default ResultNums;
