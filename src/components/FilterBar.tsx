
import React, { useState } from 'react';

const FilterBar = () => {
  const filters = ['Filters', 'Tops', 'Dresses', 'New In', 'On Sale'];
  const [activeFilter, setActiveFilter] = useState(0);

  const handleFilterClick = (index: number) => {
    setActiveFilter(index);
    console.log(`Filter clicked: ${filters[index]}`);
  };

  return (
    <div className="sticky top-0 z-10 bg-white border-b border-gray-200 px-4 py-3">
      <div className="flex space-x-3 overflow-x-auto scrollbar-hide">
        {filters.map((filter, index) => (
          <button
            key={index}
            onClick={() => handleFilterClick(index)}
            className={`flex-shrink-0 px-4 py-2 rounded-full border text-sm font-medium transition-colors cursor-pointer ${
              index === activeFilter
                ? 'border-black bg-black text-white'
                : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50 hover:border-gray-400'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterBar;
