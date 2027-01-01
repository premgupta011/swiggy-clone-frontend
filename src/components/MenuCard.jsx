import { useState } from "react";
import MiniMenuCard from "./MiniMenuCard";

const MenuCard = ({ title, itemCards }) => {
  const [isOpened, setIsOpened] = useState(true);
  return (
    <div>
      <div
        className="flex justify-between hover:cursor-pointer"
        onClick={() => {
          (setIsOpened(!isOpened), console.log(isOpened));
        }}
      >
        <h1 className="font-bold text-xl">
          {" "}
          {title} ({itemCards.length}){" "}
        </h1>

        <i
          className={
            isOpened ? `fi fi-rr-angle-small-up` : `fi fi-rr-angle-small-down`
          }
        ></i>
      </div>

      {/* <hr /> */}

      <div>
        {isOpened
          ? itemCards.map(({ card: { info } }, index) => (
              <>
                <MiniMenuCard info={info} index={index} />
                <hr className="my-4 border-gray-400 opacity-75" />
              </>
            ))
          : ""}
      </div>
    </div>
  );
};

export default MenuCard;
