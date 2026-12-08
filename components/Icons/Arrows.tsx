
import { SVGProps } from "react"

export const ArrowRight = (props: SVGProps<SVGSVGElement>) => {
    return (
        <svg width="17" height="13" viewBox="0 0 17 13" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <path d="M3.25 13C3.20768 13 3.16748 12.9915 3.12939 12.9746C3.09131 12.9577 3.05534 12.9365 3.02148 12.9111C2.95378 12.8434 2.91992 12.7651 
            2.91992 12.6763C2.91992 12.5874 2.95378 12.5091 3.02148 12.4414L8.64551 6.83008L3.02148 1.20605C2.95378 1.13835 2.91992 1.06006 2.91992 
            0.971191C2.91992 0.882324 2.95378 0.808269 3.02148 0.749023C3.08073 0.681315 3.1569 0.647461 3.25 0.647461C3.3431 0.647461 3.41927 0.681315 
            3.47852 0.749023L9.33105 6.58887C9.3903 6.65658 9.41992 6.73486 9.41992 6.82373C9.41992 6.9126 9.3903 6.99089 9.33105 7.05859L3.47852 
            12.9111C3.44466 12.9365 3.40869 12.9577 3.37061 12.9746C3.33252 12.9915 3.29232 13 3.25 13Z" fill="#70B916" />
        </svg>
    )
}


export const LongArrowRight = ({ classNamePath, ...props }: SVGProps<SVGSVGElement> & {
    classNamePath?: string;
}) => {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <path d="M4 12L20 12M14 6L20 12L14 18" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={`${classNamePath}`} />
        </svg>
    )
}
