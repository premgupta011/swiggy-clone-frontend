import React, { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import Card from "./Card";
const RestaurantMenu = () => {
  const { id } = useParams();

  console.log(id);
  const [menuData, setMenuData] = useState([]);
  async function fetchData() {
    const allData = await fetch(
      `https://foodfire.onrender.com/api/menu?page-type=REGULAR_MENU&complete-menu=true&lat=21.1702401&lng=72.83106070000001&&submitAction=ENTER&restaurantId=${id}`,
    );
    const res = await allData.json();
    console.log(res);
    setMenuData(res);
    console.log(menuData.statusCode);
  }
  useEffect(() => {
    fetchData();
  }, []);

  const location = useLocation();

  return (
    <div>
      {/* online reastaurant */}
      {menuData?.data?.cards[0]?.card?.card?.text}
      <div>{/* <Card data={[menuData]} /> */}</div>
    </div>
  );
};

export default RestaurantMenu;
