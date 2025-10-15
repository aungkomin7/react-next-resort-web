import React from "react";

const AboutOurGuestsCard = ({ card: { image, name, comment } }) => {
  return (
    <div className="w-full max-w-md px-8 py-4 mt-16 bg-white rounded-lg shadow-lg dark:bg-gray-800">
      <div className="flex justify-center -mt-16 md:justify-end">
        <img
          className="object-cover w-20 h-20 border-2 border-blue-500 rounded-full dark:border-blue-400"
          src={image}
        />
      </div>
      <h2 className="mt-2 text-xl font-semibold text-gray-800 dark:text-white md:mt-0">
        {name}
      </h2>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-200">{comment}</p>

      <div className="flex items-center justify-between mt-4">
        <div>
          {Array.from({ length: 5 }, (_, i) => (
            <span className="text-yellow-400" key={i}>{i < 5 ? "★" : "☆"}</span>
          ))}
        </div>
        <span className="text-lg font-medium text-blue-600 dark:text-blue-300">
          John Doe
        </span>
      </div>
    </div>
  );
};

export default AboutOurGuestsCard;
