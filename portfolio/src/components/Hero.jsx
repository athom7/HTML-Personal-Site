import { motion } from 'framer-motion'
import { HiArrowDown, HiMail } from 'react-icons/hi'
import { FaLinkedin } from 'react-icons/fa'
import { useThemeColors } from '../hooks/useThemeColors'

// TODO: Add your professional headshot image
// Place your image at: src/assets/images/headshot.jpg
// See src/assets/images/README.md for specifications
// Uncomment the line below once you've added your image:
// import headshot from '../assets/images/headshot.jpg'

const Hero = () => {
  const colors = useThemeColors()

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className={`absolute top-1/4 left-1/4 w-96 h-96 ${colors.bgGlow} rounded-full blur-3xl`}
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
          className={`absolute bottom-1/4 right-1/4 w-96 h-96 ${colors.bgGlow2} rounded-full blur-3xl`}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Grid layout: Text left, Image right on desktop; Stack on mobile with image on top */}
          <div className="flex flex-col md:grid md:grid-cols-2 gap-8 md:gap-12 items-center">

            {/* Text Content - Left side on desktop */}
            <div className="order-2 md:order-1 text-center md:text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-6">
                  <span className="text-gradient glow">Andreas Thomsen</span>
                </h1>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h2 className="text-2xl md:text-3xl font-semibold text-slate-300 mb-4">
                  Commercial Excellence Specialist
                </h2>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="text-lg md:text-xl text-slate-400 mb-8 leading-relaxed"
              >
                Transforming business needs into digital solutions. Bridging commercial operations and IT
                to drive measurable impact through process optimization and strategic stakeholder management.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start items-center"
              >
                <a
                  href="#contact"
                  className={`group px-8 py-3 bg-gradient-to-r ${colors.gradient} text-white rounded-lg font-semibold hover:shadow-lg ${colors.gradientHover} transition-all duration-300 flex items-center gap-2`}
                >
                  <HiMail className="group-hover:scale-110 transition-transform" />
                  Get in Touch
                </a>
                <a
                  href="https://linkedin.com/in/andreasthomsen7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group px-8 py-3 border-2 border-slate-600 text-slate-300 rounded-lg font-semibold ${colors.borderHover} ${colors.textHover} transition-all duration-300 flex items-center gap-2`}
                >
                  <FaLinkedin className="group-hover:scale-110 transition-transform" />
                  LinkedIn Profile
                </a>
              </motion.div>
            </div>

            {/* Headshot Image - Right side on desktop, top on mobile */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="order-1 md:order-2 flex justify-center md:justify-end"
            >
              <div className="relative headshot-container">
                {/* Gradient border effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${colors.gradient} rounded-full blur-md opacity-75`}></div>

                {/* Image container */}
                <div className="relative">
                  {/* Placeholder with gradient background until image is added */}
                  <div className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-slate-800 shadow-2xl relative">
                    {/*
                      Replace the placeholder div below with your actual image:
                      <img
                        src={headshot}
                        alt="Andreas Thomsen"
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    */}
                    <div className={`w-full h-full bg-gradient-to-br ${colors.gradient} opacity-20 flex items-center justify-center`}>
                      <span className="text-slate-400 text-sm text-center px-4">
                        Add headshot.jpg<br/>to see your image
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Scroll indicator - centered below both columns */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="mt-12 md:mt-16 text-center"
          >
            <a href="#about" className="inline-block">
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className={`${colors.text} ${colors.textHover} transition-colors`}
              >
                <HiArrowDown size={32} />
              </motion.div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero
