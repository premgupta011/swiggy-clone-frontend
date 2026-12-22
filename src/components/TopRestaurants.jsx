import React, { useState, useEffect } from "react";
import Card from "./Card";

const TopRestaurants = () => {
  const [data, setData] = useState([]);
  const [next, setNext] = useState(0);
  const [title, setTitle] = useState("");
  const fetchData = async () => {
    const bodyData = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=18.9690247&lng=72.8205292&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING",
    );
    const result = await bodyData.json();
    // console.log(result);
    const cared =
      result?.data?.cards[1]?.card.card?.gridElements?.infoWithStyle
        ?.restaurants;
    console.log(
      result?.data?.cards[1]?.card.card?.gridElements?.infoWithStyle
        ?.restaurants,
    );
    setTitle(result?.data?.cards[1]?.card.card?.header.title);
    setData(cared);
  };
  const handlePrev = () => {
    setNext((prev) => (next >= 0 ? 0 : prev + 41));
    console.log(next);
  };
  const handleNext = () => {
    setNext((prev) => (next <= -460 ? -460 : prev - 41));
    console.log(next);
  };
  useEffect(() => {
    fetchData();
  }, []);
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
            <i class="fi fi-rr-angle-left"></i>
          </div>
          <div
            onClick={handleNext}
            className="rounded-4xl bg-[#D6D8D9] w-8 flex justify-center items-center hover:cursor-pointer"
            style={{ backgroundColor: next <= -420 ? "#E9EAEA" : "" }}
          >
            <i class="fi fi-rr-angle-right"></i>
          </div>
        </div>
      </div>
      <Card data={data} next={next} />
    </div>
  );
};

export default TopRestaurants;
