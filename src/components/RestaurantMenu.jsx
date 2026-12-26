import React, { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import Card from "./Card";
const RestaurantMenu = () => {
  const { id } = useParams();

  console.log(id.split("-").at(-1).slice(4, 9));
  const [menuData, setMenuData] = useState([]);
  const [resInfo, setResInfo] = useState([]);
  const [discountData, setDiscountData] = useState([]);
  const realId = id.split("-").at(-1).slice(4);
  // console.log(id.split("-"));
  async function fetchData() {
    const allData = await fetch(
      `https://foodfire.onrender.com/api/menu?page-type=REGULAR_MENU&complete-menu=true&lat=21.1702401&lng=72.83106070000001&&submitAction=ENTER&restaurantId=${realId}`,
    );
    const res = await allData.json();
    // console.log(res);
    setMenuData(res?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards);
    setResInfo(res?.data?.cards[2]?.card?.card?.info);
    setDiscountData(
      res?.data?.cards[3]?.card?.card?.gridElements?.infoWithStyle?.offers,
    );
    console.log(res?.data?.cards[2]?.card?.card?.info);
  }
  useEffect(() => {
    fetchData();
  }, []);

  const location = useLocation();

  return (
    <div className="main w-full h-screen ">
      <div className="w-[80%] m-auto  ">
        <div className="top">
          <p>
            {" "}
            Home/{resInfo.city}/{resInfo.name}{" "}
          </p>

          <p className="title text-2xl font-bold mt-10">{resInfo.name}</p>
          <div className="box w-full h-[30%] border"></div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantMenu;
