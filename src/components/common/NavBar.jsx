import React from "react";
import { MdKeyboardArrowDown } from "react-icons/md";
import { LiaSearchSolid } from "react-icons/lia";
import Image from "next/image";
import Btn from "./Btn";

const NavBar = () => {
  const menuItems = [
    { label: "Products", hasDropdown: true },
    { label: "Recipes" },
    { label: "About Us" },
    { label: "News" },
    { label: "Search", isSearch: true },
  ];

  return (
    <>
      <div className="w-[89%] h-[95px] bg-[#231F20] fixed top-4 left-[50%] translate-x-[-50%] rounded-3xl max-xl:rounded-[15px] max-xl:w-[97%] max-xl:h-[70px] z-[100]">
        <div className="w-full h-full flex relative justify-between items-center max-xl:justify-end max-xl:px-[10px]">
          {/* Left */}
          <div className="w-full h-full  text-white px-9 py-4 flex items-center gap-8 text-[19.5px] leading-[20px] F1 max-xl:hidden">
            {menuItems.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-1 cursor-pointer justify-center"
              >
                {/* Normal text */}
                <span className="pb-1 border-b border-transparent hover:border-white transition-all duration-200\">
                  {item.label}
                </span>

                {/* Dropdown arrow */}
                {item.hasDropdown && (
                  <span className="text-xs">
                    {" "}
                    <MdKeyboardArrowDown className="text-[16px]" />
                  </span>
                )}

                {/* Search Icon */}
                {item.isSearch && (
                  <span className="w-[15px] h-[15px] ml-[7px] bg-white text-black rounded-[4px] flex items-center justify-center text-xs font-bold">
                    <LiaSearchSolid className="text-[8px]" />
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Right */}
          <div className="w-full h-full flex justify-end items-center gap-[10px] px-[20px]  max-xl:hidden ">
            <Btn text={"Find Product"} theam={"light"} status={"big"} />
            <Btn text={"Dine With Us"} theam={"dark"} status={"big"} />
          </div>

          {/* Logo-Center */}
          <div className="w-fit h-fit absolute top-[50%] translate-y-[-50%] left-[45%] transform-x-[-45%] max-xl:left-[1%] ">
            <Image
              className="w-[150px] object-cover object-center max-xl:w-[80px] "
              src={"/svg/logo.svg"}
              width={1000}
              height={1000}
              alt="Logo"
            />
          </div>

          {/* Small-Btn ------------------------------------------------------------------------------ */}
          <div className="w-fit h-fit flex justify-center items-center border-[1px] border-white rounded-[10px] F1 text-white px-[10px] py-[7px] xl:hidden">
            <p>Find Product</p>
          </div>

          {/* Small-Menu-Btn -------------------------------------------------------------------------- */}
          <div className="w-fit h-fit flex justify-center items-center bg-white px-[4px] py-[5px] rounded-[10px] ml-[4px] xl:hidden">
            <label className="burger scale-[0.7]" htmlFor="burger">
              <input type="checkbox" id="burger" />
              <span></span>
              <span></span>
              <span></span>
            </label>
          </div>
        </div>
      </div>
    </>
  );
};

export default NavBar;
