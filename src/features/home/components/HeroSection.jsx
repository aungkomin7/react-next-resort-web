"use client";
import Link from "next/link";
import React, { useRef } from "react";
import Typed from "typed.js";
import { SlSocialInstagram, SlSocialFacebook } from "react-icons/sl";
import { TbBrandBooking } from "react-icons/tb";
import { SiWhatsapp } from "react-icons/si";
import { Mail } from "lucide-react";

const HeroSection = () => {
  // Create reference to store the DOM element containing the animation
  const el = useRef(null);

  React.useEffect(() => {
    const typed = new Typed(el.current, {
      strings: ["Paradise.", "Rendezvous Phangan."],
      typeSpeed: 100,
      backSpeed: 10,
      loop: true,
      loopCount: Infinity,
      showCursor: false,
    });

    return () => {
      // Destroy Typed instance during cleanup to stop animation
      typed.destroy();
    };
  }, []);
  return (
    <section>
      <div className="bg-[url(/bg.jpg)] bg-cover bg-center">
        <div className=" py-52 bg-black/50">
          <div className="container mx-auto px-5 ">
            <div className="flex flex-col ">
              <p className="text-6xl font-bold  text-white mb-8  ">
                Welcome to{" "}
                <span
                  ref={el}
                  className="bg-gradient-to-r from-emerald-400 to-cyan-400  bg-clip-text text-transparent "
                ></span>
              </p>
              <p className="text-2xl  mb-5 font-medium leading-10 text-white pr-72 ">
                Experience deluxe bungalows in the heart of Koh Phangan's
                jungle. Surrounded by nature, elevated above the forest floor.
              </p>
              <div className="flex gap-5 mb-10">
                <Link
                  href={``}
                  className="text-white bg-gradient-to-r from-green-400 via-green-500 to-green-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
                >
                  Explore Our Rooms
                </Link>
                <Link
                  href={``}
                  className="text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
                >
                  Contact Us
                </Link>
              </div>
              <div className="flex items-center gap-5 ">
                <a href={``}>
                  <SlSocialInstagram className="size-6 text-pink-400" />
                </a>
                <a href={``}>
                  <SlSocialFacebook className="size-6 text-blue-400" />
                </a>
                <a href={``}>
                  <TbBrandBooking className="size-7 text-blue-800" />
                </a>
                <a href={``}>
                  <SiWhatsapp className="size-6 text-green-400" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-center items-center gap-2 py-4 bg-amber-200 text-sm font-medium text-black">
        <Mail className="size-5" />
        <p className=" ">Book direct with us and save 10%!</p>
        <a className="underline " href="#">example.com</a>
      </div>
    </section>
  );
};

export default HeroSection;
