import React from "react";
import RightCard from "./RightCard";

const RightContent = (props) => {
  return (
    <div
      id="right"
      className="h-full overflow-x-auto flex flex-nowrap gap-10  w-3/4 p-4 "
    >
      {props.users.map(function (elm, idx) {
        return (
          <RightCard
            key={idx}
            color={elm.color}
            id={idx}
            img={elm.img}
            tag={elm.tag}
          />
        );
      })}
    </div>
  );
};

export default RightContent;
