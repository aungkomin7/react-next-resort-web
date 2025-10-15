import React from "react";
import AboutOurGuestsCard from "./AboutOurGuestsCard";

const AboutOurGuestsSection = () => {
  const guestCards = [
    {
      id: 1,
      name: "Alice Johnson",
      comment:
        "Had an amazing stay! The bungalow was cozy, and the view was breathtaking.",
      image:
        "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=200&auto=format&fit=crop&q=60",
    },
    {
      id: 2,
      name: "Michael Smith",
      comment:
        "The beachfront villa was perfect for our family vacation. Highly recommend!",
      image:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=60",
    },
  ];

  return (
    <section>
      <div className=" py-20  bg-gray-50 dark:bg-gray-900 ">
        <div className="flex flex-col items-center gap-2  px-64 mb-5 ">
          <h3 className="text-4xl font-bold dark:text-white ">
            About Our Guests
          </h3>
          <p className="text-center leading-8 text-lg">
            Hear from travelers who have experienced the magic of The Rendezvous
            Phangan.
          </p>
        </div>
        <div className="flex justify-center gap-8 ">
          {guestCards.map((el) => (
            <AboutOurGuestsCard className="" key={el.id} card={el} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutOurGuestsSection;
