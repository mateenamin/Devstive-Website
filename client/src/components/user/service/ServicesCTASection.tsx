import { motion } from 'framer-motion';
import { 
  Rocket, 
  CheckCircle,
  ArrowRight,
} from 'lucide-react';


// CTA Section
const ServiceCTA = () => {
  return (
    <div className="relative min-h-[60vh] bg-gradient-to-br from-white via-cyan-50/30 to-blue-50/40 overflow-hidden flex items-center justify-center py-20">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-[#26A6D8]/10 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-300/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-gradient-to-r from-[#26A6D8]/10 to-blue-500/10 backdrop-blur-sm rounded-full border border-[#26A6D8]/20 mb-8">
            <Rocket className="w-5 h-5 text-[#26A6D8]" />
            <span className="text-sm font-bold text-[#1a8ab8] tracking-wider">GET STARTED TODAY</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            <span className="text-slate-900">Let's Build Something</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#26A6D8] via-[#1e90c9] to-[#1a7fba]">
              Amazing Together
            </span>
          </h2>

          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Whether you're launching a product, upgrading your stack, or exploring AI — Devstive is ready to help you scale with confidence
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-[#26A6D8] to-blue-500 text-white font-bold rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center gap-2 group"
            >
              Start Your Project
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.a>

            <motion.a
              href="/portfolio"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white/80 backdrop-blur-sm text-[#26A6D8] font-bold rounded-xl border border-[#26A6D8]/20 hover:border-[#26A6D8]/40 hover:bg-white transition-all duration-300 shadow-lg"
            >
              View Our Work
            </motion.a>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-8 text-slate-600">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-[#26A6D8]" />
              <span className="text-sm">Free Consultation</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-[#26A6D8]" />
              <span className="text-sm">Fast Turnaround</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-[#26A6D8]" />
              <span className="text-sm">24/7 Support</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ServiceCTA;