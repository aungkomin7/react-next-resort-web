import { Mail } from "lucide-react";
import React from "react";

const RoomHeroSection = () => {
  return (
    <section className="mb-15">
      <div className="bg-[url(/bg.jpg)] bg-cover bg-center">
        <div className=" py-36 bg-black/50">
          <div className="container mx-auto px-5 ">
            <div className="flex flex-col items-center">
              

              <h1 className="text-6xl font-bold  text-white mb-8  ">
                Our Rooms
              </h1>
              <p className="text-2xl  mb-5 font-medium leading-10 text-white text-center px-52 ">
                Experience comfort elevated above the jungle floor. Our unique
                deluxe bungalows offer the perfect blend of modern amenities and
                natural immersion.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-center items-center gap-2 py-4 bg-amber-200 text-sm font-medium text-black">
        <Mail className="size-5" />
        <p className=" ">Book direct with us and save 10%!</p>
        <a className="underline " href="#">
          example.com
        </a>
      </div>
    </section>
  );
};

export default RoomHeroSection;
