import { motion } from "framer-motion"
import Lottie from "lottie-react"
import Robot from "@/assets/contact/Robot.json"

import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import {
  User,
  AtSign,
  FileText,
  MessageSquare,
  Send,
  Loader2,
  Circle,
  CheckCircle,
  XCircle,
} from "lucide-react"

import { useForm, Controller } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import PhoneInput, { isValidPhoneNumber, parsePhoneNumber } from "react-phone-number-input"
import "react-phone-number-input/style.css"

import SuccessModal from "@/components/user/common/SuccessModal"
import ErrorModal from "@/components/user/common/ErrorModal"

// ✅ Schema with validation rules
const contactSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phone: z
    .string()
    .refine(
      (val) => {
        if (!val) return true
        try {
          if (!isValidPhoneNumber(val)) return false
          const parsed = parsePhoneNumber(val)
          if (!parsed) return false
          const digitsOnly = parsed.nationalNumber || ""
          return digitsOnly.length >= 9 && digitsOnly.length <= 16
        } catch {
          return false
        }
      },
      "Invalid phone number (must be 9–16 digits and valid country code)"
    )
    .optional(),
  subject: z.string().optional(),
  service: z.string().min(1, "Please select a service"),
  message: z.string().min(10, "Message must be at least 10 characters"),
})

type ContactFormData = z.infer<typeof contactSchema>

const ContactFormSection: React.FC = () => {
  const [loading, setLoading] = useState(false)
  const [successOpen, setSuccessOpen] = useState(false)
  const [errorOpen, setErrorOpen] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    watch,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    setLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // ✅ Auto-format the phone number into +XX-XXX-XXXXXXX
      let formattedPhone = data.phone
      if (data.phone) {
        try {
          const parsed = parsePhoneNumber(data.phone)
          if (parsed) {
            formattedPhone = parsed.formatInternational().replace(/\s/g, "-")
          }
        } catch (err) {
          console.warn("Phone format error:", err)
        }
      }

      console.log("Form Data:", { ...data, phone: formattedPhone })
      setSuccessOpen(true)
    } catch (error) {
      console.error(error)
      setErrorOpen(true)
    } finally {
      setLoading(false)
    }
  }

  // ✅ Watch fields
  const fullName = watch("fullName")
  const email = watch("email")
  const phone = watch("phone")
  const subject = watch("subject")
  const service = watch("service")
  const message = watch("message")

  // ✅ CheckStatus Icons
  const CheckStatus = ({ isValid, hasError }: { isValid: boolean; hasError: boolean }) => {
    if (isValid) return <CheckCircle className="w-4 h-4 text-green-500" />
    if (hasError) return <XCircle className="w-4 h-4 text-red-500" />
    return <Circle className="w-4 h-4 text-gray-300" />
  }

  return (
    <section className="w-full isolate_container overflow-hidden scrollbar-hide">
      <div className="mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Lottie Animation */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <Lottie
            animationData={Robot}
            loop={true}
            className="w-72 h-72 md:w-96 md:h-96"
          />
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="shadow-lg border border-gray-200 rounded-2xl">
            <CardContent>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-2xl font-semibold text-gray-800 mb-8 text-center"
              >
                Contact Us
              </motion.h2>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 scrollbar-hide">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 scrollbar-hide">
                  {/* Full Name */}
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      placeholder="Full Name"
                      {...register("fullName")}
                      className={`pl-10 py-6 border rounded-md transition-colors ${errors.fullName
                          ? "border-red-500 focus:ring-red-500"
                          : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                        }`}
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <CheckStatus isValid={!!fullName && !errors.fullName} hasError={!!errors.fullName} />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="relative">
                    <AtSign className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      type="email"
                      placeholder="Email Address"
                      {...register("email")}
                      className={`pl-10 pr-10 py-6 border rounded-md transition-colors ${errors.email
                          ? "border-red-500 focus:ring-red-500"
                          : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                        }`}
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <CheckStatus isValid={!!email && !errors.email} hasError={!!errors.email} />
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="relative">
                    <Controller
                      name="phone"
                      control={control}
                      render={({ field }) => (
                        <PhoneInput
                          {...field}
                          international
                          defaultCountry="PK"
                          placeholder="+92-300-1234567"
                          onChange={(val) => {
                            if (!val) {
                              field.onChange(val)
                              return
                            }
                            // ✅ Keep only digits
                            const digits = val.replace(/\D/g, "")

                            // ✅ Restrict to max 16 digits
                            if (digits.length <= 16) {
                              field.onChange(val)
                            }
                          }}
                          className={`pl-4 pr-10 py-3 w-full rounded-md border transition-colors ${errors.phone
                              ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                              : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                            }`}
                        />
                      )}
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <CheckStatus isValid={!!phone && !errors.phone} hasError={!!errors.phone} />
                    </div>
                  </div>



                  {/* Subject */}
                  <div className="relative">
                    <FileText className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      placeholder="Subject"
                      {...register("subject")}
                      className={`pl-10 pr-10 py-6 border rounded-md transition-colors ${errors.subject
                          ? "border-red-500 focus:ring-red-500"
                          : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                        }`}
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <CheckStatus isValid={!!subject && !errors.subject} hasError={!!errors.subject} />
                    </div>
                  </div>
                </div>

                {/* Service Select */}
                <div className="relative">
                  <Controller
                    name="service"
                    control={control}
                    render={({ field }) => (
                      <Select onValueChange={field.onChange} value={field.value}>
                        <SelectTrigger
                          className={`w-full pl-4 pr-10 py-6 border rounded-md transition-colors ${errors.service
                              ? "border-red-500 focus:ring-red-500"
                              : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                            }`}
                        >
                          <SelectValue placeholder="What are you looking for?" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="web">Web App Development</SelectItem>
                          <SelectItem value="mobile">Mobile App Development</SelectItem>
                          <SelectItem value="ai">AI Integration</SelectItem>
                          <SelectItem value="uiux">UI/UX Design</SelectItem>
                          <SelectItem value="marketing">SEO & Digital Marketing</SelectItem>
                          <SelectItem value="qa">Quality Assurance & DevOps</SelectItem>
                          <SelectItem value="saas">SaaS Platform Development</SelectItem>
                          <SelectItem value="custom">Custom Software</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    <CheckStatus isValid={!!service && !errors.service} hasError={!!errors.service} />
                  </div>
                </div>

                {/* Message */}
                <div className="relative">
                  <MessageSquare className="absolute left-3 top-4 text-gray-400 w-5 h-5" />
                  <Textarea
                    rows={5}
                    placeholder="Your Message"
                    {...register("message")}
                    className={`pl-10 pr-10 py-3 border rounded-md transition-colors ${errors.message
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                      }`}
                  />
                  <div className="absolute right-3 top-4">
                    <CheckStatus isValid={!!message && !errors.message} hasError={!!errors.message} />
                  </div>
                </div>

                {/* Submit */}
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-indigo-500 text-white py-3 rounded-md font-medium flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>

        <SuccessModal open={successOpen} onClose={() => setSuccessOpen(false)} />
        <ErrorModal open={errorOpen} onClose={() => setErrorOpen(false)} />
      </div>
    </section>
  )
}

export default ContactFormSection
