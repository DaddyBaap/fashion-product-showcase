
import React, { useState } from 'react';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';

const FilterBar = () => {
  const filters = ['Filters', 'Tops', 'Dresses', 'New In', 'On Sale'];
  const [activeFilter, setActiveFilter] = useState(0);

  const handleFilterClick = (index: number) => {
    setActiveFilter(index);
    console.log(`Filter clicked: ${filters[index]}`);
  };

  return (
    <div className="sticky top-0 z-50 bg-white border-b border-gray-200 px-4 py-3 shadow-sm">
      <div className="flex space-x-3 overflow-x-auto scrollbar-hide">
        {filters.map((filter, index) => (
          <button
            key={index}
            onClick={() => handleFilterClick(index)}
            className={`flex-shrink-0 flex items-center gap-2 px-3 py-1.5 rounded-lg border-2 border-gray-400 text-sm font-medium transition-colors cursor-pointer bg-white text-gray-700 hover:bg-gray-50 hover:border-gray-500`}
          >
            {index === 0 && <SlidersHorizontal size={14} />}
            {filter}
            {index === 0 && <ChevronDown size={14} />}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterBar;
