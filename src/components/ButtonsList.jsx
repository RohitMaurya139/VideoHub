import React from 'react'
import Button from './Button.jsx';
const ButtonsList = () => {
  const list = [
    "All",
    "Music",
    "Trending",
    "Live",
    "Gaming",
    "News",
    "Sports",
    "Movies",
    "Tutorials",
    "Comedy",
    "Technology",
    "Fitness",
    "Cooking",
    "Vlogs",
   
   
  ];

  return (
    <div className="overflow-x-auto scroll-smooth scrollbar-hide">
      <div className="flex gap-2 w-max">
        {list.map((item, index) => (
          <Button value={item} key={index} />
        ))}
      </div>
    </div>
  );
};

export default ButtonsList