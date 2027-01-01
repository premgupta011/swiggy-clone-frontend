const MiniMenuCard = ({ info, index }) => {
  // console.log(info);
  return (
    <div
      key={index}
      className="w-full  min-h-58 mt-4 mb-4 p-4 flex justify-between items-center"
    >
      {/* <p> {info.name} </p> */}
      <div className="left flex flex-col gap-1.5">
        <div>
          {info?.itemAttribute?.vegClassifier === "VEG" ? (
            <svg
              xmlns="http://w3.org"
              viewBox="0 0 24 24"
              width="20"
              height="20"
              role="img"
              aria-label="Vegetarian"
            >
              <rect
                x="2"
                y="2"
                width="20"
                height="20"
                rx="2"
                fill="none"
                stroke="#00A651"
                stroke-width="2"
              />
              <circle cx="12" cy="12" r="5.5" fill="#00A651" />
            </svg>
          ) : (
            <svg
              xmlns="http://w3.org"
              viewBox="0 0 24 24"
              width="20"
              height="20"
              role="img"
              aria-label="Non-vegetarian"
            >
              <rect
                x="2"
                y="2"
                width="20"
                height="20"
                rx="2"
                fill="none"
                stroke="#944A28"
                stroke-width="2"
              />
              <polygon points="12,6.5 18,16.5 6,16.5" fill="#944A28" />
            </svg>
          )}
        </div>
        <p className="font-bold text-lg text-[#02060cbf]"> {info.name} </p>
        {console.log(info.price)}
        <p className="font-semibold">
          {" "}
          {info.price
            ? `${info.price / 100}Rs.`
            : `${info.defaultPrice / 100}Rs.`}{" "}
        </p>
        <p className="text-[13px] font-bold flex gap-1 items-center">
          {" "}
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            fillColor="#116649"
          >
            <rect width="14" height="14" fill="transparent"></rect>
            <path
              d="M5.67163 3.99166C6.22068 2.34179 6.49521 1.51686 7 1.51686C7.50479 1.51686 7.77932 2.34179 8.32837 3.99166L8.65248 4.96556H9.60668C11.4122 4.96556 12.315 4.96556 12.4703 5.45302C12.6256 5.94049 11.8893 6.4628 10.4167 7.50744L9.67376 8.03444L9.97544 8.94095C10.5325 10.615 10.8111 11.452 10.4033 11.754C9.99553 12.056 9.27604 11.5457 7.83705 10.5249L7 9.93112L6.16295 10.5249C4.72396 11.5457 4.00447 12.056 3.5967 11.754C3.18893 11.452 3.46747 10.615 4.02456 8.94095L4.04557 8.87783C4.18081 8.47145 4.24843 8.26825 4.18684 8.08006C4.12525 7.89187 3.94958 7.76725 3.59824 7.51802C2.11566 6.46633 1.37437 5.94049 1.52971 5.45302C1.68504 4.96556 2.5878 4.96556 4.39332 4.96556H5.34752L5.67163 3.99166Z"
              fill="#116649"
            ></path>
          </svg>
          <span className="text-green-700">
            {info?.ratings?.aggregatedRating?.rating}
          </span>
          <span className="font-semibold text-[#02060cbf]">
            {info?.ratings?.aggregatedRating?.ratingCountV2
              ? `(${info?.ratings?.aggregatedRating?.ratingCountV2})`
              : ""}
          </span>
        </p>
        <p className="text-[#02060cbf] text-[14px]"> {info.description} </p>
      </div>
      <div className="right flex flex-col items-center justify-center">
        <div className="image w-40 m-4">
          <img
            className="w-full "
            src={`https://media-assets.swiggy.com/swiggy/image/upload/${info.imageId}`}
            alt=""
          />
        </div>
        <button className="relative bottom-8 bg-gray-100 rounded-lg w-26 h-9 hover:bg-gray-300 hover:cursor-pointer">
          <span className="text-green-700 font-bold text-xl text-center">
            Add
          </span>
        </button>
        <span className="text-[12px] text-[#02060cbf]">customizable</span>
      </div>
    </div>
  );
};

export default MiniMenuCard;
