import React from "react";
import { useState, useEffect } from "react";
const OnYourMind = () => {
  const [data, setData] = useState([]);
  const [next, setNext] = useState(0);
  const fetchData = async () => {
    const bodyData = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=18.9690247&lng=72.8205292&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING",
    );
    const result = await bodyData.json();
    // console.log(result);
    const cared = result?.data?.cards[0]?.card?.card?.imageGridCards?.info;
    // console.log(cared);
    setData(cared);
  };
  const handlePrev = () => {
    setNext((prev) => (next >= 0 ? 0 : prev + 41));
    console.log(next);
  };
  const handleNext = () => {
    setNext((prev) => (next <= -164 ? -164 : prev - 41));
    console.log(next);
  };
  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div className="shadow-sm overflow-hidden">
      {" "}
      <div className="flex justify-between">
        <div>
          <h1 className="font-bold text-2xl">What's on your mind ?</h1>
        </div>
        <div className="scrollbtn flex gap-1">
          <div
            onClick={handlePrev}
            className="rounded-4xl bg-[#D6D8D9] w-8 flex justify-center items-center hover:cursor-pointer"
            style={{ backgroundColor: next >= 0 ? "#E9EAEA" : "" }}
          >
            <i class="fi fi-rr-angle-left"></i>
          </div>
          <div
            onClick={handleNext}
            className="rounded-4xl bg-[#D6D8D9] w-8 flex justify-center items-center hover:cursor-pointer"
            style={{ backgroundColor: next <= -164 ? "#E9EAEA" : "" }}
          >
            <i class="fi fi-rr-angle-right"></i>
          </div>
        </div>
      </div>
      <div
        className={`flex mt-4 transition-all duration-300  `}
        style={{ transform: `translateX(${next}%)` }}
      >
        {data.map((item) => {
          return (
            <img
              src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_288,h_360/${item.imageId}`}
              alt=""
              className="w-38 hover:cursor-pointer  hover:scale-105 transition-all "
            />
          );
        })}
      </div>
    </div>
  );
};

export default OnYourMind;
