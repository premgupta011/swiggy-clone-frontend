import React from "react";
import { Link } from "react-router-dom";

const Card = ({ data, next }) => {
  // console.log(data)
  return (
    <>
      {data.map((item) => {
        // console.log(item.cta.link.split("/").at(-1));
        return (
          <Link
            to={`/restaurantmenu/${item.cta.link.split("/")[5]}`}
            state={{ restaurant: item }}
          >
            <div className="shrink-0 w-60 h-100 hover:scale-95 transition-all duration-300 hover:cursor-pointer ">
              <div className="shrink-0 h-[50%] relative">
                <img
                  className="object-cover w-full h-full rounded-2xl"
                  src={`https://media-assets.swiggy.com/swiggy/image/upload/${item.info.cloudinaryImageId}`}
                  alt=""
                />
                <div className="w-full h-full  absolute bottom-0 rounded-2xl bg-linear-to-t from-black/70 via-transparent to-transparent flex justify-center items-end text-2xl text-white font-extrabold ">
                  {/* <p className="mb-1">Buy One Get One</p> */}
                </div>
              </div>
              <div className="description p-2">
                <div className="font-bold">{item.info.name}</div>
                <div className="flex gap-1">
                  <i className="fi fi-ss-star text-sm"></i>
                  <p>{item.info.avgRating}</p>{" "}
                  <p className="font-extrabold   text-center relative bottom-1">
                    .
                  </p>
                  <p className="font-semibold">{item.info.sla.slaString}</p>
                </div>
                <div>
                  {item.info.cuisines.map((each, i) => (
                    <span key={i}>
                      {each} {i !== item.info.cuisines.length - 1 ? ", " : ""}
                    </span>
                  ))}
                </div>
                <div>{item.info.locality}</div>
              </div>
            </div>
          </Link>
        );
      })}
    </>
  );
};

export default Card;
