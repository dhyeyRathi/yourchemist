import React from "react"

const Badge = ({ children }: { children: string | React.ReactNode }) => {
    return (
        <span className='px-[8px] py-[4px] flex max-w-fit justify-center items-center rounded-[100px] bg-secondary text-white text-14'>
            {children}
        </span>
    )
}

export default Badge