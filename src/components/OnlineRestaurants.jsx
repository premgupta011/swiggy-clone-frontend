import React from "react";
import Card from "./Card";

const OnlineRestaurants = ({ data }) => {
  return (
    <div className="flex  gap-10 flex-col mt-10 ">
      <p className="font-bold text-2xl">
        Restaurants with online food delievery in Mumbai
      </p>
      <div className="flex flex-wrap gap-15 ">
        <Card data={data} />
      </div>
    </div>
  );
};

export default OnlineRestaurants;
