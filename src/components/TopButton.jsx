"use client";
import { ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";

const TopButton = () => {
  const [isShow, setIsShow] = useState(false);

  // Show/hide button when scrolling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setIsShow(true);
      } else {
        setIsShow(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to top function
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    isShow && (
      <button
        onClick={handleScrollTop}
        className="p-2.5 bg-emerald-400 rounded-full fixed bottom-5 right-5 cursor-pointer animate-bounce duration-150 shadow-lg hover:bg-emerald-500"
      >
        <ChevronUp className="size-5 text-white" />
      </button>
    )
  );
};

export default TopButton;
