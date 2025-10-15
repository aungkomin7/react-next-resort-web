import React from "react";

const OurUniqueRoomCard = ({ card: { image, title, description } }) => {
  return (
    <div className=" bg-white  border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
      <div>
        <img className="rounded-t-lg" src={image} />
      </div>
      <div className="p-5">
        <div>
          <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            {title}
          </h5>
        </div>
        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
          {description}
        </p>
      </div>
    </div>
  );
};

export default OurUniqueRoomCard;
