import { motion, AnimatePresence } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'

const VerticalText = () => {
  const location = useLocation()
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  // const getPageName = () => {
  //   const path = location.pathname
  //   if (path === '/') return ''
  //   return path.substring(1).toUpperCase().replace(/_/g, ' ')
  // }


const getPageName = () => {
  const path = location.pathname;
  if (path === '/') return '';

  const segments = path.substring(1).split('/');
  let name = segments[0].toUpperCase().replace(/_/g, ' ');

  // Remove "-DETAIL" if present
  if (name.endsWith('-DETAILS')) {
    name = name.replace('-DETAILS', '');
  }

  return name;
};


  const pageName = getPageName()
  
  const containerVariants = {
    hidden: { 
      opacity: 0,
      // y: isMounted ? 0 : 20,
      // x: isMounted ? 20 : 0,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.5,
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
    exit: {
      opacity: 0,
      y: 0,
      transition: {
        duration: 0.3
      }
    }
  }

  const letterVariants = {
    hidden: { 
      opacity: 0,
      y: 0,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: "easeInOut"
      }
    }
  }

  return (
    <AnimatePresence mode="wait">
      {pageName && (
        <motion.div
          key={pageName}
          className="flex flex-col items-center space-y-4 fixed left-0 top-1/2 -translate-y-1/2 z-20 rotate-180"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {pageName.split('').map((letter, index) => (
            <motion.span
              key={index}
              variants={letterVariants}
              className="heading font-light text-transparent border  rotate-90 hover:scale-110 transition-all duration-300"
              style={{ WebkitTextStroke: '1px gray', margin: '0 5px' }}
            >
              {letter}
            </motion.span>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default VerticalText