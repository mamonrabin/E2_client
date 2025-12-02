"use client";
import { colorSizeList } from "@/src/api/colorSizeApi";
import React, { useState } from "react";

const ColorOrSizeFunction = () => {
  // Unique colors
  const uniqueColors = Array.from(
    new Map(colorSizeList.map((item) => [item.colorCode, item])).values()
  );

  // Default selected color = first
  const [selectedColor, setSelectedColor] = useState(uniqueColors[0] || null);

  // Selected size
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  // Sizes for selected color
  const sizesForSelectedColor = selectedColor
    ? colorSizeList.filter((item) => item.colorCode === selectedColor.colorCode)
    : [];

  // Reset size if user changes color
  const handleColorClick = (color: typeof uniqueColors[0]) => {
    setSelectedColor(color);
    setSelectedSize(null); // reset size selection
  };

  return (
    <div className="mt-2">
      <h2>Color:</h2>
      <div className="flex gap-2">
        {uniqueColors.map((color) => (
          <div key={color.id}>
            <p
              className={`w-5 h-5 rounded cursor-pointer border-2 mt-2 ${
                selectedColor?.colorCode === color.colorCode
                  ? "border-black"
                  : "border-transparent"
              }`}
              style={{ backgroundColor: color.colorCode }}
              onClick={() => handleColorClick(color)}
              title={color.colorName}
            ></p>
          </div>
        ))}
      </div>

      {selectedColor && (
        <div className="mt-2">
          <h2>Size For : <span className="uppercase">{selectedColor.colorName}</span></h2>
          <div className="flex gap-2 mt-2">
            {sizesForSelectedColor.map((sizeItem) => (
              <div
                key={sizeItem.id}
                onClick={() => setSelectedSize(sizeItem.size)}
                className={`w-8 h-7 border border-gray-300 flex items-center justify-center text-sm rounded cursor-pointer 
                  ${
                    selectedSize === sizeItem.size
                      ? "bg-black text-white"
                      : "hover:bg-gray-200"
                  }
                `}
              >
                {sizeItem.size.toUpperCase()}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ColorOrSizeFunction;
