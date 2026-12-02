import { SVGProps } from "react"

export const ArrowDropdown = (props: SVGProps<SVGSVGElement>) => {
    return (
        <svg width="20" height="10" viewBox="0 0 20 10" fill="none" xmlns="http://www.w3.org/2000/svg" {...props} >
            <g clipPath="url(#clip0_2020_1129)" className="fill-secondary group-hover:fill-primary transition-all duration-300">
                <path d="M14.5166 2.04333L15.3999 2.9275L10.5857 7.74333C10.5086 7.82096 10.4168 7.88257 10.3158 7.92461C10.2148 7.96665 10.1064 
                7.98829 9.99697 7.98829C9.88753 7.98829 9.77917 7.96665 9.67813 7.92461C9.57709 7.88257 9.48536 7.82096 9.40822 7.74333L4.59155 
                2.9275L5.47489 2.04417L9.99572 6.56417L14.5166 2.04333Z" />
            </g>
            <defs>
                <clipPath id="clip0_2020_1129">
                    <rect width="10" height="20" fill="white" transform="matrix(0 1 -1 0 20 0)" />
                </clipPath>
            </defs>
        </svg>
    )
}

export const ArrowButtonRight = (props: SVGProps<SVGSVGElement>) => {
    return (
        <svg width="9" height="16" viewBox="0 0 9 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <path d="M0.000225067 14.6924L1.30909 16L8.43816 8.8734C8.55308 8.75921 8.64428 8.62342 8.70651 8.47384C8.76874 8.32426 8.80078 8.16386 8.80078 8.00185C8.80078 7.83985 8.76874 7.67944 8.70651 7.52986C8.64428 7.38029 8.55308 7.24449 8.43816 7.1303L1.30909 0L0.00145912 1.30763L6.69259 8L0.000225067 14.6924Z" fill="#282828" />
        </svg>

    )
}

export const ArrowButtonLeft = (props: SVGProps<SVGSVGElement>) => {
    return (
        <svg width="9" height="16" viewBox="0 0 9 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <path d="M8.80056 14.6924L7.49169 16L0.362622 8.8734C0.247705 8.75921 0.156505 8.62342 0.094272 8.47384C0.0320386 8.32426 0 8.16386 0 8.00185C0 7.83984 0.0320386 7.67944 0.094272 7.52986C0.156505 7.38029 0.247705 7.24449 0.362622 7.1303L7.49169 0L8.79932 1.30763L2.10819 8L8.80056 14.6924Z" fill="#282828" />
        </svg>

    )
}


