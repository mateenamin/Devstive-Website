import type { FC } from "react"
import Lottie from "lottie-react"
import loader from "@/assets/common/loader.json"

interface LottieLoaderProps {
  className?: string
}

const LottieLoader: FC<LottieLoaderProps> = ({ className }) => {
  return (
    <div
      className={`flex items-center justify-center w-full h-full ${className}`}
    >
      <Lottie animationData={loader} loop={true} className="w-32 h-32" />
    </div>
  )
}

export default LottieLoader
