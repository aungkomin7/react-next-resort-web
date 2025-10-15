"use client";
import { Moon, Sun } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation"; // ✅ Import pathname hook

const Header = () => {
  const [isDark, setIsDark] = useState(false);
  const [isShow, setIsShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const pathname = usePathname(); // ✅ Current route path

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Our Rooms", href: "/our-rooms" },
    { name: "Testimonials", href: "/testimonials" },
    { name: "Restaurant", href: "/restaurant" },
    { name: "About Us", href: "/about-us" },
    { name: "Contact", href: "/contact" },
    { name: "Things To Do", href: "/things-to-do" },
  ];

  // Load saved theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    } else {
      document.documentElement.classList.remove("dark");
      setIsDark(false);
    }
  }, []);

  const handleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDark(true);
    }
  };

  // Hide/show header on scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 120) {
        if (currentScrollY > lastScrollY) {
          setIsShow(false);
        } else {
          setIsShow(true);
        }
      } else {
        setIsShow(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-transform duration-300 ease-in-out ${
        isShow ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="flex justify-between items-start pt-5 px-5 container mx-auto">
        {/* Logo */}
        <Link href="/">
          <img
            className="size-11 object-cover rounded-full"
            src="https://images.unsplash.com/photo-1759405095326-6bf1105294b2?w=600&auto=format&fit=crop&q=60"
            alt="Logo"
          />
        </Link>

        {/* Navigation */}
        <nav className="flex gap-6 bg-white dark:bg-[#212121] px-6 py-3 rounded-full shadow-[0_3px_10px_rgb(0,0,0,0.2)]">
          {navItems.map((item, idx) => {
            const isActive = pathname === item.href; // ✅ Check active route
            return (
              <Link
                key={idx}
                href={item.href}
                className={`text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? "text-emerald-500 dark:text-emerald-400" // ✅ Active color
                    : "text-gray-800 dark:text-gray-200 hover:text-emerald-500"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Theme toggle */}
        <div>
          <button
            onClick={handleTheme}
            className="p-2.5 rounded-full cursor-pointer bg-white dark:bg-[#212121] shadow-[0_3px_10px_rgb(0,0,0,0.2)]"
          >
            {isDark ? (
              <Sun className="size-5 text-yellow-500" />
            ) : (
              <Moon className="size-5 text-emerald-500" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
