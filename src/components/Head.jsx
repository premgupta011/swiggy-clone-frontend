import React from "react";
import { Link, Outlet } from "react-router-dom";

const Head = () => {
  return (
    <div>
      <div className="w-full h-20 shadow-xl flex justify-center items-center sticky top-0 z-50 bg-white ">
        <div className="content flex justify-between items-center w-[80%] h-full ">
          <div className="left flex items-center justify-center gap-7 ">
            <div className="logo w-12  rounded-2xl ">
              <Link to={"/"}>
                <img
                  src="/src/assets/images.jpg"
                  alt=""
                  className="h-full w-full rounded-2xl"
                />
              </Link>
            </div>
            <div className="flex gap-2 justify-center items-center">
              <p className="font-bold border-b-2 border-gray-">Other</p>
              <p>Loco colony Raipur</p>
              {/* <i className="fi fi-rr-shopping-cart"></i> */}
              <i className="fi fi-rr-angle-down text-xs pt-2 text-orange-500 font-extrabold"></i>
            </div>
          </div>
          <div className="right flex gap-20 font-semibold">
            <div className="flex gap-2">
              <i className="fi fi-rr-building pt-0.5"></i>
              <p>Swiggy Corporate</p>
            </div>
            <div className="flex gap-2">
              <i className="fi fi-rr-search pt-0.5"></i>
              <p>Search</p>
            </div>
            <div className="flex gap-2">
              <i className="fi fi-rr-badge-percent pt-0.5"></i>
              <p>Offers</p>
            </div>
            <div className="flex gap-2">
              <i className="fi fi-rr-interrogation pt-0.5"></i>
              <p>Help</p>
            </div>
            <div className="flex gap-2">
              <i className="fi fi-rr-user pt-0.5"></i>
              <p>Sign In</p>
            </div>
            {/* <p>Seach</p>
          <p>Offers</p>
          <p>Help</p>
          <p>Sign In</p> */}
          </div>
        </div>
      </div>
      <Outlet />
    </div>
  );
};

export default Head;
