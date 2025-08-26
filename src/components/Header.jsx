import React from 'react'
import logo from "../assets/logo3.PNG"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { useDispatch } from 'react-redux';
import  { addIsMenuButton } from "../utils/appSlice"
const Header = () => {

  const dispatch =useDispatch()
  const HandelMenuButton = () => {

    dispatch(addIsMenuButton())
}
  return (
    <div className="grid grid-flow-col shadow-sm p-2 ">
      <div className="flex items-center col-span-1">
        <img
          onClick={HandelMenuButton}
          className="w-5 h-5 ml-2 cursor-pointer"
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Hamburger_icon.svg/1200px-Hamburger_icon.svg.png"
          alt=""
        />

        <img
          src={logo}
          alt=""
          className="w-40 h-auto rounded-xl m-2 cursor-pointer "
        />
      </div>
      <div className="m-2 col-span-10 ">
        <input
          type="text"
          className="w-1/2 border-l-2 border-t-2 border-b-2 border-gray-300 rounded-l-full px-2 py-2 focus:outline-none "
          placeholder="Search"
        />
        <button className="bg-red-500 border-2 border-red-500  text-white font-semibold px-4 py-2 rounded-r-full">
          <FontAwesomeIcon icon={faMagnifyingGlass} />
        </button>
      </div>
      <div>
        <img
          className="w-8 h-8 m-2 col-span-1"
          src="https://t4.ftcdn.net/jpg/02/29/75/83/360_F_229758328_7x8jwCwjtBMmC6rgFzLFhZoEpLobB6L8.jpg"
          alt="user"
        />
      </div>
    </div>
  );
}

export default Header


