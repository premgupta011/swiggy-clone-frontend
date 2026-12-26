import React, { useEffect, useState } from "react";
import OnYourMind from "./OnYourMind";
import TopRestaurants from "./TopRestaurants";
import OnlineRestaurants from "./OnlineRestaurants";
import { useNavigate } from "react-router-dom";

const Body = () => {
  const [data, setData] = useState([]);
  const [title, setTitle] = useState("");
  const [restaurantData, setRestaurantData] = useState([]);
  const [onMind, setOnMind] = useState([]);
  const [onlineRestaurant, setOnlineRestaurant] = useState([]);
  const bodyData = async () => {
    const allData = await fetch(
      // "https://www.swiggy.com/dapi/restaurants/list/v5?lat=21.2081914&lng=81.375872501&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING",
      // "https://www.swiggy.com/dapi/restaurants/list/v5?lat=18.9690247&lng=72.8205292&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING",
      `https://foodfire.onrender.com/api/restaurants?lat=21.2081914&lng=81.375872501&page_type=DESKTOP_WEB_LISTING`,
    );
    const result = await allData.json();
    // console.log(result);
    setData(result);
    // console.log(
    //   result?.data?.cards[1]?.card.card?.gridElements?.infoWithStyle
    //     ?.restaurants,
    // );
    setRestaurantData(
      result?.data?.cards[1]?.card.card?.gridElements?.infoWithStyle
        ?.restaurants,
    );
    // console.log(restaurantData);
    setOnMind(result?.data?.cards[0]?.card?.card?.imageGridCards?.info);
    // console.log(result);
    setTitle(result?.data?.cards[1]?.card.card?.header.title);
    setOnlineRestaurant(
      result?.data?.cards[4]?.card.card?.gridElements?.infoWithStyle
        ?.restaurants,
    );
    console.log(result);
  };
  useEffect(() => {
    bodyData();
  }, []);
  return (
    <div className="w-full mt-4">
      <div className="w-[75%] mx-auto  gap-2 ">
        {" "}
        <OnYourMind data={onMind} />
        <TopRestaurants data={restaurantData} title={title} />
        <OnlineRestaurants data={restaurantData} />
      </div>
    </div>
  );
};

export default Body;
