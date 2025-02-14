import React from "react";

const InputNums = ({ textInput, bgColor = "#1b1b1b", onClick }) => {
  return (
    <input
      type="button"
      className="inputNum"
      value={textInput}
      style={{ backgroundColor: bgColor }}
      onClick={onClick}
    />
  );
};

export default InputNums;
