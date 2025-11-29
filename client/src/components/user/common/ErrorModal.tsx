import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { motion } from "framer-motion"
import Lottie from "lottie-react"
import Chatbot from "@/assets/common/Error.json" // ⚠️ Replace with an error animation if you have one

interface ErrorModalProps {
  open: boolean
  onClose: () => void
  message?: string
}

const ErrorModal: React.FC<ErrorModalProps> = ({ open, onClose, message }) => {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-sm rounded-2xl bg-red-50 shadow-xl border border-red-200">
        
        {/*  Lottie Error Animation */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex justify-center mb-6"
        >
          <Lottie
            animationData={Chatbot}
            loop={true}
            autoplay={true}
            className="w-52 h-52 drop-shadow-lg"
          />
        </motion.div>

        <DialogHeader>
          <DialogTitle className="flex items-center justify-center text-red-700 text-2xl font-bold tracking-wide">
             Error
          </DialogTitle>
        </DialogHeader>

        {/*  Error Message */}
        <p className="text-gray-700 text-center text-lg font-medium px-6 pb-6 leading-relaxed">
          {message || "Something went wrong. Please try again or contact support if the issue persists."}
        </p>
      </DialogContent>
    </Dialog>
  )
}

export default ErrorModal
