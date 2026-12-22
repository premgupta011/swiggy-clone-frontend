import React, { useEffect, useState } from "react";
import OnYourMind from "./OnYourMind";
import TopRestaurants from "./TopRestaurants";

const Body = () => {
  return (
    <div className="w-full mt-4">
      <div className="w-[75%] mx-auto  gap-2 ">
        {" "}
        <OnYourMind />
        <TopRestaurants />
      </div>
    </div>
  );
};

export default Body;
