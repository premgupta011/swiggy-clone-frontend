import { useState } from "react";

const MenuCard = ({ title, itemCards }) => {
  const [isOpened, setIsOpened] = useState(true);
  return (
    <div>
      <div className="flex justify-between">
        <h1>
          {" "}
          {title} ({itemCards.length}){" "}
        </h1>

        <i
          className={
            isOpened ? `fi fi-rr-angle-small-up` : `fi fi-rr-angle-small-down`
          }
          onClick={() => {
            (setIsOpened(!isOpened), console.log(isOpened));
          }}
        ></i>
      </div>

      <hr />

      <div>
        {isOpened
          ? itemCards.map(
              (
                {
                  card: {
                    info: { name },
                  },
                },
                index,
              ) => <p key={index}> {name} </p>,
            )
          : ""}
      </div>
    </div>
  );
};

export default MenuCard;
