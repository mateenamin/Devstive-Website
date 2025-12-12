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
  Zap,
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
    <section className="relative w-full bg-gradient-to-br from-white via-cyan-50/30 to-blue-50/40 overflow-hidden paddingbottom paddingleft paddingright">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-[#26A6D8]/10 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-300/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 px-5 py-2.5 bg-gradient-to-r from-[#26A6D8]/10 to-blue-500/10 backdrop-blur-sm rounded-full border border-[#26A6D8]/20 mb-6"
          >
            <Zap className="w-5 h-5 text-[#26A6D8]" />
            <span className="text-sm font-bold text-[#1a8ab8] tracking-wider">GET IN TOUCH</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl lg:text-6xl font-extrabold mb-6"
          >
            <span className="text-slate-900">Let's Start a</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#26A6D8] via-[#1e90c9] to-[#1a7fba]">
              Conversation
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-600 text-lg max-w-3xl mx-auto"
          >
            Have a project in mind? We'd love to hear about it. Fill out the form and we'll get back to you within 24 hours
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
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
            <Card className="bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/20 hover:border-[#26A6D8]/30 rounded-2xl">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 scrollbar-hide">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 scrollbar-hide">
                    {/* Full Name */}
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                      <Input
                        placeholder="Full Name"
                        {...register("fullName")}
                        className={`pl-10 py-6 border rounded-lg transition-colors ${
                          errors.fullName
                            ? "border-red-500 focus:ring-red-500"
                            : "border-slate-200 focus:border-[#26A6D8] focus:ring-[#26A6D8]"
                        }`}
                      />
                      <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        <CheckStatus isValid={!!fullName && !errors.fullName} hasError={!!errors.fullName} />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="relative">
                      <AtSign className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                      <Input
                        type="email"
                        placeholder="Email Address"
                        {...register("email")}
                        className={`pl-10 pr-10 py-6 border rounded-lg transition-colors ${
                          errors.email
                            ? "border-red-500 focus:ring-red-500"
                            : "border-slate-200 focus:border-[#26A6D8] focus:ring-[#26A6D8]"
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
                              const digits = val.replace(/\D/g, "")
                              if (digits.length <= 16) {
                                field.onChange(val)
                              }
                            }}
                            className={`pl-4 pr-10 py-3 w-full rounded-lg border transition-colors ${
                              errors.phone
                                ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                                : "border-slate-200 focus:border-[#26A6D8] focus:ring-[#26A6D8]"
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
                      <FileText className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                      <Input
                        placeholder="Subject"
                        {...register("subject")}
                        className={`pl-10 pr-10 py-6 border rounded-lg transition-colors ${
                          errors.subject
                            ? "border-red-500 focus:ring-red-500"
                            : "border-slate-200 focus:border-[#26A6D8] focus:ring-[#26A6D8]"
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
                            className={`w-full pl-4 pr-10 py-6 border rounded-lg transition-colors ${
                              errors.service
                                ? "border-red-500 focus:ring-red-500"
                                : "border-slate-200 focus:border-[#26A6D8] focus:ring-[#26A6D8]"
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
                    <MessageSquare className="absolute left-3 top-4 text-slate-400 w-5 h-5" />
                    <Textarea
                      rows={5}
                      placeholder="Your Message"
                      {...register("message")}
                      className={`pl-10 pr-10 py-3 border rounded-lg transition-colors ${
                        errors.message
                          ? "border-red-500 focus:ring-red-500"
                          : "border-slate-200 focus:border-[#26A6D8] focus:ring-[#26A6D8]"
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
                    className="w-full bg-gradient-to-r from-[#26A6D8] to-blue-500 text-white py-6 rounded-lg font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all duration-300"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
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
      </div>
    </section>
  )
}

export default ContactFormSection