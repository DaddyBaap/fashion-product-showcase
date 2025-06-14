
import React from 'react';
import { Heart, Search, Bookmark } from 'lucide-react';

const NavigationBar = () => {
  const navItems = [
    { label: 'For You', icon: Heart, active: false },
    { label: 'Clothing', icon: Search, active: false },
    { label: 'Shoes', icon: Bookmark, active: false },
    { label: 'Accessories', icon: Heart, active: false },
    { label: 'Sale', icon: Bookmark, active: true, highlight: true },
  ];

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="flex justify-around items-center py-3">
        {navItems.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <div
              key={index}
              className={`flex flex-col items-center space-y-1 px-2 py-1 ${
                item.active ? 'text-black' : 'text-gray-500'
              } ${item.highlight ? 'relative' : ''}`}
            >
              <div className="relative">
                <IconComponent className="h-6 w-6" />
                {item.highlight && (
                  <div className="absolute -top-1 -right-1 bg-green-500 text-white text-xs rounded-full px-1 py-0.5 leading-none">
                    SALE
                  </div>
                )}
              </div>
              <span className="text-xs font-medium">{item.label}</span>
              {item.active && (
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-black"></div>
              )}
            </div>
          );
        })}
      </div>
    </nav>
  );
};

export default NavigationBar;
