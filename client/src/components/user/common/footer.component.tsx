import {
  Send,
  AtSign,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
} from "lucide-react";

const Footer: React.FC = () => {
  return (
    <div
      className="w-full child_container pb-10 bg-black/90 to-blue-600 text-white relative flex items-center"
    >
      {/* Footer content */}
      <div className="relative z-10 w-full flex flex-col md:flex-row justify-between items-center md:items-start gap-10 text-center md:text-left">
        
        {/* Left: Company Info */}
        <div className="w-full md:w-1/3 space-y-4">
          <img src="/common/Logo_Light.svg" alt="logo" className="mx-auto md:mx-0 w-42" />
          <p>dev.soft.wicks@gmail.com</p>
          <p>+92 335 4342880</p>
          <p className="text-gray-400">
            ©2019 Softwicks / All rights reserved / Privacy
          </p>
        </div>

        {/* Middle: Social Links */}
        <div className="w-full md:w-1/3 space-y-4 flex flex-col items-center md:items-start">
          <h1 className="subheading3 text-white">Follow Us</h1>

          <div className="flex flex-col gap-3 text-sm">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center md:justify-start gap-2 hover:text-blue-400 transition-colors"
            >
              <Facebook className="w-4 h-4" />
              Facebook
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center md:justify-start gap-2 hover:text-blue-300 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center md:justify-start gap-2 hover:text-pink-400 transition-colors"
            >
              <Instagram className="w-4 h-4" />
              Instagram
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center md:justify-start gap-2 hover:text-sky-400 transition-colors"
            >
              <Twitter className="w-4 h-4" />
              Twitter
            </a>
          </div>
        </div>

        {/* Right: Contact Info */}
        <div className="w-full md:w-1/3 h-full">
          <div className="w-full space-y-6 h-full flex flex-col items-center md:items-end">
            <h1 className="subheading3 text-white">Let’s Connect!</h1>

            {/* Email Subscription Input */}
            <div className="relative w-full md:w-auto max-w-sm mx-auto md:mx-0">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full pl-12 pr-16 py-3 rounded-md bg-white/90 text-gray-800 placeholder-gray-500 shadow-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-300 ease-in-out"
              />

              {/* Left Icon */}
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">
                <AtSign />
              </div>

              {/* Send Button */}
              <div
                title="subscribe"
                className="absolute right-0 top-1/2 transform hover:px-8 px-6 -translate-y-1/2 text-white bg-gradient-to-r from-indigo-300/5 via-blue-400 to-indigo-500 rounded-sm p-3 hover:from-blue-400/5 hover:via-indigo-500 hover:to-indigo-600 transition-all duration-500 cursor-pointer"
              >
                <Send />
              </div>
            </div>

            <p className="text-sm text-gray-200">Let’s get connected and stay updated!</p>
            <p className="text-xs text-gray-400 w-full text-center md:text-right">
              Developed by <span className="font-semibold text-white">Softwicks</span>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Footer;
