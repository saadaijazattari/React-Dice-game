import React from "react";

const Rules = ({ rules }) => {
  return (
    <div className="flex justify-center">
      <div
        className={`bg-red-100  py-5 px-7  rounded  ${
          rules ? "block" : "hidden"
        } absolute `}
      >
        <h1 className="font-bold text-base sm:text-lg mb-6">How to play dice game</h1>
        <ul className="font-medium text-base sm:text-lg list-disc">
          <li>
            <p>Select any number</p>
          </li>
          <li>
            <p>Click on dice image</p>
          </li>
          <li>
            <p>
              after click on dice if selected number is equal to dice number you
              will get same point as dice
            </p>
          </li>
          <li>
            <p>Select any number</p>
          </li>
          <li>
            <p>if you get wrong guess then 2 point will be dedcuted</p>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Rules;
