import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { motion } from "framer-motion"
import Lottie from "lottie-react"
import Chatbot from "@/assets/common/Success.json"

interface SuccessModalProps {
  open: boolean
  onClose: () => void
  message?: string
}

const SuccessModal: React.FC<SuccessModalProps> = ({ open, onClose, message }) => {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-sm rounded-2xl bg-green-50">
        

        {/* ✅ Lottie Success Animation */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex justify-center mb-6"
        >
          <Lottie
            animationData={Chatbot}
             loop={true}       // 🔁 Infinite loop
            autoplay={true}  
            className="w-48 h-48" // Bigger animation
          />
        </motion.div>
<DialogHeader>
          <DialogTitle className="flex items-center justify-center text-green-600 text-xl font-semibold">
             Success
          </DialogTitle>
        </DialogHeader>
        {/* ✅ Message Below Animation */}
        <p className="text-gray-800 text-center text-base font-medium px-4 pb-4">
          {message || "Your message has been sent successfully!"}
        </p>
      </DialogContent>
    </Dialog>
  )
}

export default SuccessModal
