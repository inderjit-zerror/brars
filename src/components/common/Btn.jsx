import React from 'react'
import { MdKeyboardArrowRight } from "react-icons/md";

const Btn = ({text,theam,status}) => {
  return (
    <div className={`w-fit h-fit F1 px-[20px] hover:px-[25px] rounded-[10px] select-none cursor-pointer transition-all py-[13px]  flex justify-center items-center ${theam === 'dark'? 'bg-[#231F20] border-[1px] border-white text-white' : 'bg-white text-black'} gap-[10px] ${status === 'big'? 'text-[22px] leading-[22px]' : 'text-[16px] leading-[16px]'} tracking-tight`}>
      {text}

      <div className={`w-[17px] h-[17px] justify-center items-center ${theam === 'dark'? 'bg-white text-black':' bg-black text-white'} rounded-[4px]`}>
        <span className='w-full h-full flex justify-center items-center' >
            <MdKeyboardArrowRight  className='text-[14px]' />
        </span>
      </div>

    </div>
  )
}

export default Btn
