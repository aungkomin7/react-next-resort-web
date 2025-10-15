import { SlSocialInstagram, SlSocialFacebook } from "react-icons/sl";
import { TbBrandBooking } from "react-icons/tb";
import { SiWhatsapp } from "react-icons/si";
import { PiTelegramLogo } from "react-icons/pi";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
const Footer = () => {
  const navItems = [
    { name: "Our Rooms", href: "/our-rooms" },
    { name: "Restaurant", href: "/restaurant" },
    { name: "Things To Do", href: "/things-to-do" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <footer className="mt-auto">
      <div className="container px-6 py-12 mx-auto">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <h1 className="max-w-lg text-xl mb-4 font-semibold tracking-tight text-gray-800 xl:text-2xl dark:text-white">
              Your Logo
            </h1>
            <p className="mb-8">
              Experience deluxe bungalows in the heart of Koh Phangan's jungle.
              Surrounded by nature, offering unique eco-deluxe accommodations
              for the perfect tropical getaway.
            </p>
            <div className="flex items-center gap-5">
              <a href={``}>
                <SlSocialInstagram className="size-5 text-pink-400" />
              </a>
              <a href={``}>
                <SlSocialFacebook className="size-6 text-blue-400" />
              </a>
              <a href={``}>
                <TbBrandBooking className="size-7 text-blue-800" />
              </a>
              <a href={``}>
                <PiTelegramLogo className="size-6 text-blue-800" />
              </a>
              <a href={``}>
                <SiWhatsapp className="size-5 text-green-400" />
              </a>
            </div>
          </div>
          <div>
            <p className="font-semibold text-gray-800 dark:text-white">
              Quick Link
            </p>
            <div className="flex flex-col items-start mt-5 space-y-2">
              {navItems.map((el, idx) => (
                <Link
                  key={idx}
                  href="#"
                  className="text-gray-600 transition-colors duration-300 dark:text-gray-300 dark:hover:text-blue-400 hover:underline hover:text-blue-500"
                >
                  {el.name}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="font-semibold text-gray-800 dark:text-white">
              Our Address
            </p>
            <div className="flex flex-col items-start mt-5 space-y-2">
              <div className="flex items-center gap-2">
                <Mail className="size-4" />
                <a
                  href="#"
                  className="text-gray-600 transition-colors duration-300 dark:text-gray-300 dark:hover:text-blue-400 hover:underline hover:text-blue-500"
                >
                  example.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="size-4" />
                <a
                  href="#"
                  className="text-gray-600 transition-colors duration-300 dark:text-gray-300 dark:hover:text-blue-400 hover:underline hover:text-blue-500"
                >
                  (+66) 0990017215 (WhatsApp)
                </a>
              </div>
              <div className="flex items-center  gap-2 ">
                <div>
                  <MapPin className="size-4 " />
                </div>
                <a
                  href="#"
                  className="text-gray-600    transition-colors duration-300 dark:text-gray-300 dark:hover:text-blue-400 hover:underline hover:text-blue-500"
                >
                  45/14 ม 5, Ban Tai Ko Pha-ngan District Surat Thani 84280
                </a>
              </div>
            </div>
          </div>
        </div>
        <hr className="my-6 border-gray-200 md:my-8 dark:border-gray-700" />
        <div className="flex items-center justify-center">
          <p>&copy; 2025 The Rendezvous Phangan. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
