import React from "react"
import { ArrowButtonLeft, ArrowButtonRight } from "./Icons/ArrowDropdown"


interface ButtonProps {
    className?: string
    children?: string | React.ReactNode
    onClick?: () => void
    reverse?: boolean
    onClickLeft?: () => void
    onClickRight?: () => void
}
const Button = ({ className, children, onClick }: ButtonProps) => {
    return (
        <button className={`${className} font-agenda font-[400] flex max-w-fit items-center text-16 py-[12px] px-[24px] rounded-[100px]
        bg-primary cursor-pointer gap-8 text-white hover:bg-primary-muted transition-all duration-300 font-normal tracking-wider
`} onClick={onClick}>
            {children}
        </button>
    )
}

export default Button

export const ButtonVar2 = ({ className, children, onClick }: ButtonProps) => {
    return (
        <button className={`${className} font-agenda font-[600] flex text-center justify-center items-center text-16 py-[6px] px-[24px] rounded-[100px]
        bg-white border border-primary cursor-pointer gap-8 text-primary hover:text-white hover:bg-primary-muted transition-all duration-300 font-normal tracking-wider
`} onClick={onClick}>
            {children}
        </button>
    )
}

export const ArrowButtons = ({ className, children, onClickLeft, onClickRight, reverse = false }: ButtonProps) => {
    if (reverse) {
        return (
            <div className={`${className} flex gap-2 sm:gap-[16px]`}>
                <button className={`w-[38px] h-[38px] sm:w-[44px] sm:h-[44px] rounded-full border border-[#727272] flex justify-center items-center`}
                    onClick={onClickRight}>
                    <ArrowButtonRight />
                    <span className="sr-only">Arrow Button Right</span>
                </button>
                <button className={`w-[38px] h-[38px] sm:w-[44px] sm:h-[44px] rounded-full border border-[#727272] flex justify-center items-center`}
                    onClick={onClickLeft}>
                    <ArrowButtonLeft />
                    <span className="sr-only">Arrow Button Left</span>
                </button>
            </div>

        )

    }
    else {
        return (
            <div className={`${className} flex gap-2 sm:gap-[16px]`}>
                <button className={`w-[38px] h-[38px] sm:w-[44px] sm:h-[44px] rounded-full border border-[#727272] flex justify-center items-center`}
                    onClick={onClickLeft}>
                    <ArrowButtonLeft />
                    <span className="sr-only">Arrow Button Left</span>
                </button>
                <button className={`w-[38px] h-[38px] sm:w-[44px] sm:h-[44px] rounded-full border border-[#727272] flex justify-center items-center`}
                    onClick={onClickRight}>
                    <ArrowButtonRight />
                    <span className="sr-only">Arrow Button Right</span>
                </button>

            </div>

        )
    }
}
