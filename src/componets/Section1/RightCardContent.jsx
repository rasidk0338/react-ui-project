import React from "react";
const RightCordContent = (props) => {
  return (
    <div className="absolute top-0 left-0 h-full w-full  p-10 flex flex-col justify-between">
      <h2 className="bg-white rounded-full h-10 w-10 flex justify-center items-center font-bold ">
        {props.id + 1}
      </h2>
      <div>
        <p className="text-lg leading-relaxed text-white mb-14 ">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eveniet
          ullam esse nostrum sunt asperiores dolores.
        </p>
        <div className="flex justify-between">
          <button
            style={{ backgroundColor: props.color }}
            className=" rounded-full px-6 py-2 font-medium"
          >
            {props.tag}
          </button>
          <button
            style={{ backgroundColor: props.color }}
            className=" rounded-full px-3 py-2 font-medium"
          >
            <i className="ri-arrow-right-line"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RightCordContent;
