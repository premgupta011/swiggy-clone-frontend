const Discount = ({
  data: {
    info: { header, offerLogo, couponCode },
  },
}) => {
  // console.log(header, couponCode);
  return (
    <div className="main w-[40%] h-[70%] border border-slate-400 shrink-0 flex p-4 gap-4 items-center rounded-2xl">
      <div className="logo w-[15%]">
        <img
          src={`https://media-assets.swiggy.com/swiggy/image/upload/${offerLogo}`}
          alt=""
          className=" w-full "
        />
      </div>
      <div className="offers">
        <p className="text-[14px] font-semibold">{header}</p>
        <p className="text-[12px] ">{couponCode}</p>
      </div>
    </div>
  );
};

export default Discount;
