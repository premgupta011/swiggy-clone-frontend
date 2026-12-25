import React, { useState, useEffect } from "react";
import Card from "./Card";

const TopRestaurants = ({ data, title }) => {
  const [next, setNext] = useState(0);
  // console.log(data);

  const handlePrev = () => {
    setNext((prev) => (next >= 0 ? 0 : prev + 41));
    console.log(next);
  };
  const handleNext = () => {
    setNext((prev) => (next <= -400 ? -460 : prev - 41));
    console.log(next);
  };
  //   useEffect(() => {
  //     fetchData();
  //   }, []);
  return (
    <div className="mt-20 overflow-hidden  h-120 shadow-lg">
      <div className="flex justify-between">
        <div>
          <h1 className="font-bold text-2xl">{title}</h1>
        </div>
        <div className="scrollbtn flex gap-1">
          <div
            onClick={handlePrev}
            className="rounded-4xl bg-[#D6D8D9] w-8 flex justify-center items-center hover:cursor-pointer"
            style={{ backgroundColor: next >= 0 ? "#E9EAEA" : "" }}
          >
            <i className="fi fi-rr-angle-left"></i>
          </div>
          <div
            onClick={handleNext}
            className="rounded-4xl bg-[#D6D8D9] w-8 flex justify-center items-center hover:cursor-pointer"
            style={{ backgroundColor: next <= -400 ? "#E9EAEA" : "" }}
          >
            <i className="fi fi-rr-angle-right"></i>
          </div>
        </div>
      </div>
      <div
        className={`flex mt-4 transition-all duration-300 gap-10  `}
        style={{ transform: `translateX(${next}%)` }}
      >
        <Card data={data} next={next} className="flex" />
      </div>
    </div>
  );
};

export default TopRestaurants;
