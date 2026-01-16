import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AtSign,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
} from "lucide-react";

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isHovered, setIsHovered] = useState(false);

  const handleSubscribe = () => {
    if (email) {
      alert(`Thanks for subscribing with: ${email}`);
      setEmail('');
    }
  };

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, url: 'https://facebook.com', color: 'hover:text-blue-400' },
    { name: 'LinkedIn', icon: Linkedin, url: 'https://linkedin.com', color: 'hover:text-blue-300' },
    { name: 'Instagram', icon: Instagram, url: 'https://instagram.com', color: 'hover:text-pink-400' },
    { name: 'Twitter', icon: Twitter, url: 'https://twitter.com', color: 'hover:text-sky-400' },
  ];

  return (
    <footer className=" z-8 relative w-full bg-gradient-to-br from-slate-900 via-[#0d1829] to-slate-900 text-white overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#26A6D8_1px,transparent_1px),linear-gradient(to_bottom,#26A6D8_1px,transparent_1px)] bg-[size:6rem_6rem]"></div>
      </div>
      
      {/* Glowing Orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#26A6D8]/10 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse delay-1000"></div>

      <div className="relative z-10 child_container pb-6">
        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-3 gap-12 mb-12">
          
          {/* Left: Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <img src="/Common/Logo_Light.svg" alt="logo" className="mx-auto md:mx-0 w-42" />
            </div>
            
            <p className="text-slate-400 leading-relaxed">
              Transforming visions into reality with cutting-edge technology and innovative solutions.
            </p>

            <div className="space-y-4">
              <a href="mailto:dev.soft.wicks@gmail.com" className="flex items-center gap-3 text-slate-300 hover:text-[#26A6D8] transition-colors group">
                <div className="w-10 h-10 rounded-lg bg-slate-800/50 flex items-center justify-center group-hover:bg-[#26A6D8]/20 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <span>info@devstive.com</span>
              </a>
              
              <a href="tel:+923354342880" className="flex items-center gap-3 text-slate-300 hover:text-[#26A6D8] transition-colors group">
                <div className="w-10 h-10 rounded-lg bg-slate-800/50 flex items-center justify-center group-hover:bg-[#26A6D8]/20 transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <span>+92 321 4578978</span>
              </a>
              
              <div className="flex items-center gap-3 text-slate-300">
                <div className="w-10 h-10 rounded-lg bg-slate-800/50 flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <span className='max-w-[180px]'>Fazal-e-Haq Road, Allama Iqbal Town, Lahore, 54000, Pakistan</span>
              </div>
            </div>
          </motion.div>

          {/* Middle: Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#26A6D8]/20 backdrop-blur-sm rounded-full border border-[#26A6D8]/30">
              <span className="text-sm font-bold text-[#26A6D8] tracking-wider">FOLLOW US</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {socialLinks.map((social, idx) => (
                <motion.a
                  key={idx}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className={`flex items-center gap-3 p-4 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 hover:border-[#26A6D8]/50 ${social.color} transition-all group hover:-translate-y-1`}
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center group-hover:from-[#26A6D8]/20 group-hover:to-[#1e8fc4]/20 transition-all">
                    <social.icon className="w-5 h-5" />
                  </div>
                  <span className="font-medium">{social.name}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right: Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#26A6D8]/20 backdrop-blur-sm rounded-full border border-[#26A6D8]/30">
              <span className="text-sm font-bold text-[#26A6D8] tracking-wider">STAY UPDATED</span>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-3 text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-300">
                Subscribe to Our Newsletter
              </h3>
              <p className="text-slate-400 mb-6">
                Get the latest updates on technology trends and our services.
              </p>

              <div className="relative group">
                <div className={`absolute inset-0 bg-gradient-to-r from-[#26A6D8] to-cyan-500 rounded-xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`}></div>
                
                <div className="relative flex items-center bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl overflow-hidden focus-within:border-[#26A6D8]/50 transition-colors">
                  <div className="pl-4 text-slate-500">
                    <AtSign className="w-5 h-5" />
                  </div>
                  
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSubscribe()}
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-4 bg-transparent text-white placeholder-slate-500 focus:outline-none"
                  />
                  
                  <button
                    onClick={handleSubscribe}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    className="px-6 py-4 bg-gradient-to-r from-[#26A6D8] to-[#1e8fc4] hover:from-[#1e8fc4] hover:to-[#26A6D8] transition-all duration-500 group/btn"
                  >
                    <motion.div
                      animate={{ x: isHovered ? 5 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ArrowRight className="w-5 h-5" />
                    </motion.div>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="pt-8 border-t border-slate-800"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p className="text-slate-500">
              © 2025 Devstive. All rights reserved.
            </p>
            
            <div className="flex items-center gap-6">
              <a href="#" className="text-slate-500 hover:text-[#26A6D8] transition-colors">Privacy Policy</a>
              <a href="#" className="text-slate-500 hover:text-[#26A6D8] transition-colors">Terms of Service</a>
              <a href="#" className="text-slate-500 hover:text-[#26A6D8] transition-colors">Cookies</a>
            </div>
            
            <p className="text-slate-500">
              Developed by Devstive
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;