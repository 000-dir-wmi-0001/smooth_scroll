import React from "react";

const SectionA = () => {
  return (
    <div className="h-screen w-full bg-radial from-orange-400 via-amber-400 to-yellow-400">
      <div className="section-inner h-full grid grid-cols-2 gap-4 py-10 overflow-auto">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="flex items-center justify-center bg-radial from-gray-300 to-gray-800 text-white text-2xl font-bold w-96 h-96 mx-auto rounded-lg shadow-lg"
          >
            Item {i + 1}
          </div>
        ))}
      </div>
    </div>
  );
};


export default SectionA;
