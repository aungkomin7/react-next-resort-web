import React from "react";
import { FaCheckCircle } from "react-icons/fa";

const roomFeatures = [
  {
    category: "Accommodation Details",
    features: [
      "Elevated bungalow design",
      "Private balcony with jungle views",
      "Modern bathroom facilities",
      "Comfortable queen-size bed",
      "Air-conditioned",
    ],
  },
  {
    category: "Unique Features",
    features: [
      "Floor-to-ceiling windows",
      "Artistic hexagonal wall design",
      "Sustainable eco-construction",
      "Premium bedding and linens",
      "Private outdoor seating area",
    ],
  },
];

const RoomFeaturesSection = () => {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-5">
        <h2 className="text-4xl font-bold text-center mb-15 text-gray-900 dark:text-white">
          Room Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {roomFeatures.map((section, idx) => (
            <div key={idx} className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 hover:shadow-lg transition">
              <h3 className="text-2xl font-semibold mb-6 text-gray-800 dark:text-white">
                {section.category}
              </h3>
              <ul className="space-y-4">
                {section.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <FaCheckCircle className="text-green-500 mt-1" />
                    <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RoomFeaturesSection;
