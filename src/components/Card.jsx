import React from "react";

const Card = ({ data, next }) => {
  return (
    <div>
      {" "}
      <div
        className={`flex mt-4 transition-all duration-300 gap-10  `}
        style={{ transform: `translateX(${next}%)` }}
      >
        {data.map((item) => {
          return (
            <div className="shrink-0 w-70 h-100 hover:scale-95 transition-all duration-300 ">
              <div className="shrink-0 h-[50%] relative">
                <img
                  className="object-cover w-full h-full rounded-2xl"
                  src={`https://media-assets.swiggy.com/swiggy/image/upload/${item.info.cloudinaryImageId}`}
                  alt=""
                />
                <div className="w-full h-full  absolute bottom-0 rounded-2xl bg-linear-to-t from-black/70 via-transparent to-transparent "></div>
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
          );
        })}
      </div>
    </div>
  );
};

export default Card;
