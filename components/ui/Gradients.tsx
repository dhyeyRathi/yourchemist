
interface gradientProps {
    className: string
}

export const SkinGradient = ({ className }: gradientProps) => {
    return (
        <div className={`${className} bg-[#FAAE43] blur-[125px] absolute z-0 pointer-events-none`}>

        </div>
    )
}

