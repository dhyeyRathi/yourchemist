import React from 'react'

interface HeadingProps {
    children?: string | React.ReactNode
    className?: string
}


const Heading = ({ children, className }: HeadingProps) => {
    return (
        <h2 className={`${className} w-full font-agenda font-[600] text-[40px] self-center leading-[48px] text-center`}>
            {children}
        </h2>
    )
}

export default Heading

export const HeadingHighlight = ({ children, className }: HeadingProps) => {
    return (
        <span className={`${className} font-agenda font-[600] text-[40px] text-primary`}>
            {children}
        </span>
    )
}