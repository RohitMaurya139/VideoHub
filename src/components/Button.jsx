import React from 'react'

const Button = ({value}) => {
  return (
    <div>
      <button className="bg-gray-200 text-black w-fit rounded-lg px-2 hover:bg-black hover:text-white">
        {value}
      </button>
    </div>
  );
}

export default Button