import React from "react";
import OurUniqueRoomCard from "./OurUniqueRoomCard";
import Link from "next/link";

const OurUniqueRoomSection = () => {
  const cards = [
    {
      id: 1,
      title: "Deluxe Bungalow",
      description:
        "A spacious jungle-view bungalow with a private balcony and modern amenities.",
      image:
        "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?w=800&auto=format&fit=crop&q=60",
    },
    {
      id: 2,
      title: "Beachfront Villa",
      description:
        "Enjoy a stunning sea view just steps away from the beach with premium comfort.",
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=60",
    },
    {
      id: 3,
      title: "Mountain Retreat",
      description:
        "Escape into nature with a cozy room surrounded by lush greenery and calm winds.",
      image:
        "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&auto=format&fit=crop&q=60",
    },
    {
      id: 4,
      title: "Poolside Suite",
      description:
        "Relax beside the pool in a luxury suite equipped with everything you need for a perfect stay.",
      image:
        "https://plus.unsplash.com/premium_photo-1687960116497-0dc41e1808a2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cmVzb3J0fGVufDB8fDB8fHww",
    },
    {
      id: 5,
      title: "Garden Cottage",
      description:
        "Surrounded by tropical plants, this cottage offers peace, privacy, and a cozy atmosphere.",
      image:
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop&q=60",
    },
    {
      id: 6,
      title: "Sunset Loft",
      description:
        "Enjoy stunning sunset views from your loft balcony with modern interiors and natural lighting.",
      image:
        "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=800&auto=format&fit=crop&q=60",
    },
  ];

  return (
    <section className="mb-20 container mx-auto">
      <div className="flex flex-col items-center gap-2 py-16 px-64 ">
        <h3 className="text-4xl font-bold dark:text-white ">
          Our Unique Rooms
        </h3>
        <p className="text-center leading-8 text-lg">
          Experience deluxe bungalows designed for comfort and connection with
          nature. Each room offers a unique perspective of the jungle canopy.
        </p>
      </div>
      <div className="grid grid-cols-3 gap-8 px-5 mb-15">
        {cards.map((el) => (
          <OurUniqueRoomCard className="col-span-1" key={el.id} card={el} />
        ))}
      </div>
      <div className="flex justify-center">
        <Link
          href={``}
          className="text-white bg-gradient-to-r from-green-400 via-green-500 to-green-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 shadow-lg shadow-green-500/50 dark:shadow-lg dark:shadow-green-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
        >
          View All Rooms
        </Link>
      </div>
    </section>
  );
};

export default OurUniqueRoomSection;
