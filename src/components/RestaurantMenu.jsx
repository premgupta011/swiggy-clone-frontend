import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import Card from "./Card";
import Discount from "./Discount";
import MenuCard from "./MenuCard";
const RestaurantMenu = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const redirectToHome = () => {
    navigate("/");
  };
  // console.log(id.split("-").at(-1).slice(4, 9));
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
    let actualData =
      res?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter(
        (each) => {
          return each.card.card.itemCards;
        },
      );
    // console.log(actualData);
    setMenuData(actualData);
    setResInfo(res?.data?.cards[2]?.card?.card?.info);
    setDiscountData(
      res?.data?.cards[3]?.card?.card?.gridElements?.infoWithStyle?.offers,
    );
    // console.log(res?.data?.cards[2]?.card?.card?.info);
  }
  useEffect(() => {
    fetchData();
  }, []);

  // console.log(resInfo.cuisines);
  console.log(menuData);
  const [next, setNext] = useState(0);

  const handlePrev = () => {
    setNext((prev) => (next >= 0 ? 0 : prev + 41));
    // console.log(next);
  };
  const handleNext = () => {
    setNext((prev) => (next <= -164 ? -164 : prev - 41));
    // console.log(next);
  };
  const [currIndex, setCurrIndex] = useState(0);

  return (
    <div className="main w-full h-screen p-10">
      <div className="w-[60%] m-auto  ">
        <div className="top">
          <p className="text-[12px] text-slate-500 font-bold">
            {" "}
            <span
              className="hover:cursor-pointer hover:text-slate-800"
              onClick={redirectToHome}
            >
              Home
            </span>
            /{" "}
            <span
              className="hover:cursor-pointer hover:text-slate-800"
              onClick={redirectToHome}
            >
              {resInfo.city}
            </span>{" "}
            / <span className="text-slate-800">{resInfo.name}</span>{" "}
          </p>

          <p className="title text-2xl font-bold mt-10">{resInfo.name}</p>
          <div className="box w-full h-62  mt-10 rounded-2xl shadow-2xl  flex  items-start bg-linear-to-t from-slate-100 flex-col gap-2">
            <div className="m-4">
              <div className="flex gap-4">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                  strokecolor="rgba(2, 6, 12, 0.92)"
                  fillcolor="rgba(2, 6, 12, 0.92)"
                >
                  <circle
                    cx="10"
                    cy="10"
                    r="9"
                    fill="url(#StoreRating20_svg__paint0_linear_32982_71567)"
                  ></circle>
                  <path
                    d="M10.0816 12.865C10.0312 12.8353 9.96876 12.8353 9.91839 12.865L7.31647 14.3968C6.93482 14.6214 6.47106 14.2757 6.57745 13.8458L7.27568 11.0245C7.29055 10.9644 7.26965 10.9012 7.22195 10.8618L4.95521 8.99028C4.60833 8.70388 4.78653 8.14085 5.23502 8.10619L8.23448 7.87442C8.29403 7.86982 8.34612 7.83261 8.36979 7.77777L9.54092 5.06385C9.71462 4.66132 10.2854 4.66132 10.4591 5.06385L11.6302 7.77777C11.6539 7.83261 11.706 7.86982 11.7655 7.87442L14.765 8.10619C15.2135 8.14085 15.3917 8.70388 15.0448 8.99028L12.7781 10.8618C12.7303 10.9012 12.7095 10.9644 12.7243 11.0245L13.4225 13.8458C13.5289 14.2757 13.0652 14.6214 12.6835 14.3968L10.0816 12.865Z"
                    fill="white"
                  ></path>
                  <defs>
                    <linearGradient
                      id="StoreRating20_svg__paint0_linear_32982_71567"
                      x1="10"
                      y1="1"
                      x2="10"
                      y2="19"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stop-color="#21973B"></stop>
                      <stop offset="1" stop-color="#128540"></stop>
                    </linearGradient>
                  </defs>
                </svg>
                <p>
                  {" "}
                  {resInfo.avgRating} ({resInfo.totalRatingsString}){" "}
                  <span className="font-extrabold"> .</span>{" "}
                  {resInfo.costForTwoMessage}
                </p>
              </div>
              <p className="text-[14px] text-orange-600 underline font-bold hover:cursor-pointer">
                {" "}
                {resInfo?.cuisines?.map((each, i) => (
                  <span key={i}>
                    {each} {resInfo.cuisines.length - 1 > i ? "," : ""}{" "}
                  </span>
                ))}{" "}
              </p>
              {/* <i className="fi fi-ss-star text-sm mt-1"></i>{" "} */}
              <div>
                <span
                  className={
                    resInfo?.availability?.opened
                      ? `text-green-600`
                      : `text-red-500`
                  }
                >
                  {" "}
                  {resInfo?.availability?.opened ? "Open now" : "closed"}{" "}
                </span>{" "}
                .{" "}
                <span className="text-slate-600">
                  closes{" "}
                  <span className="text-slate-600">
                    {resInfo?.availability?.nextCloseTime
                      ? new Date(
                          resInfo?.availability?.nextCloseTime,
                        )?.toLocaleTimeString("en-US", {
                          hour: "2-digit",
                          minute: "2-digit",
                          hour12: true,
                        })
                      : ""}{" "}
                  </span>
                </span>
              </div>
              <div className="flex gap-4 mt-6">
                <div>
                  <div className="w-1.75 h-1.75 rounded-2xl bg-[#c4c4c4]"></div>
                  <div className="w-px h-6 bg-[#c4c4c4] ml-0.75"></div>
                  <div className="w-1.75 h-1.75 rounded-2xl bg-[#c4c4c4]"></div>
                </div>
                <div className="flex flex-col gap-2 justify-center relative bottom-2">
                  <p className="text-[14px] font-semibold">
                    Outlet{" "}
                    <span className="text-[#02060C99]">
                      {" "}
                      {resInfo?.areaName}{" "}
                    </span>{" "}
                  </p>
                  <p className="font-semibold text-[14px]">
                    {resInfo?.sla?.slaString}
                  </p>
                </div>
              </div>{" "}
            </div>
            <div className="w-full   h-px bg-[#c4c4c4]  "></div>
            <div className="sla p-4">
              {" "}
              <p className="text-[14px]">
                <i className="fi fi-rr-bicycle"></i>
                {resInfo?.sla?.lastMileTravelString} away
              </p>{" "}
            </div>
          </div>
        </div>
      </div>
      <div className=" overflow-hidden w-[60%] mx-auto pt-14">
        {" "}
        <div className="flex justify-between">
          <div>
            <h1 className="font-bold text-2xl">Deals for you</h1>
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
          className={`flex mt-4 transition-all duration-300 gap-6 shrink-0 h-[100px]  `}
          style={{ transform: `translateX(${next}%)` }}
        >
          {" "}
          {discountData.map((item) => (
            <Discount data={item} />
          ))}{" "}
        </div>
        <div className="MenuSection">
          <h2 className="text-center">Menu</h2>
          <div className="seachBar w-full mt-8 flex">
            <input
              readOnly
              type="text"
              placeholder="Search for dishes"
              className="w-full h-10 p-3 border border-slate-200 bg-slate-200 rounded-xl focus:outline-none text-center read-only"
            />
            <i className="fi fi-rr-search pt-0.5 relative right-7 top-1.5"></i>
          </div>
          <div className="accordians mt-15 ">
            {menuData.map(
              (
                {
                  card: {
                    card: { title, itemCards },
                  },
                },
                i,
              ) => (
                <MenuCard title={title} itemCards={itemCards} />
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantMenu;
