import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, MapPin, Coffee, Hotel, Briefcase, ShoppingBag, X, ChevronRight } from "lucide-react";

export default function LocalyApp() {
  const [appState, setAppState] = useState("splash"); // splash, home
  const [showAuth, setShowAuth] = useState(false);
  const [authStep, setAuthStep] = useState("phone"); // phone, otp, profile

  // Splash Screen Timer
  useEffect(() => {
    if (appState === "splash") {
      const timer = setTimeout(() => {
        setAppState("home");
        // Show Auth Popup right after Home opens
        setTimeout(() => setShowAuth(true), 1500);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [appState]);

  // CSS Styles for Liquid Glass 3D Depth
  const glassCardStyle = "bg-white/40 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_0_rgba(100,100,111,0.2)] rounded-3xl";
  const glassButtonStyle = "bg-white/50 backdrop-blur-md border border-white/80 shadow-lg rounded-2xl hover:bg-white/70 transition-all";

  return (
    <div className="relative min-h-screen w-full overflow-hidden text-gray-800 font-sans">
      {/* Animated Background (Silver/White/Light Gray) */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#f8f9fa] via-[#e9ecef] to-[#dee2e6] animate-gradient-xy"></div>
      
      {/* 1. SPLASH SCREEN */}
      <AnimatePresence>
        {appState === "splash" && (
          <motion.div
            key="splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.2, filter: "blur(10px)" }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute inset-0 z-50 flex items-center justify-center bg-gradient-to-tr from-gray-100 to-white"
          >
            <motion.div
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", damping: 12, stiffness: 100 }}
              className={`w-32 h-32 flex items-center justify-center ${glassCardStyle}`}
            >
              <span className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-gray-400 to-gray-800">
                L
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. MAIN HOME UI */}
      {appState === "home" && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 w-full h-full p-6 max-w-md mx-auto"
        >
          {/* Header */}
          <header className="flex justify-between items-center mb-6 pt-8">
            <h1 className="text-3xl font-bold tracking-tight text-gray-800">Localy</h1>
            <motion.button whileTap={{ scale: 0.9 }} className={`p-3 ${glassButtonStyle}`}>
              <MapPin size={20} className="text-gray-600" />
            </motion.button>
          </header>

          {/* Search Bar */}
          <motion.div whileHover={{ scale: 1.02 }} className={`flex items-center p-4 mb-8 ${glassCardStyle}`}>
            <Search size={22} className="text-gray-500 mr-3" />
            <input
              type="text"
              placeholder="Search restaurants, hotels, services..."
              className="bg-transparent outline-none w-full text-gray-700 placeholder-gray-400 font-medium"
            />
          </motion.div>

          {/* Categories */}
          <h2 className="text-xl font-bold mb-4 text-gray-700 drop-shadow-sm">Highlights & Services</h2>
          <div className="grid grid-cols-2 gap-4 mb-8">
            {[
              { name: "Restaurants", icon: <Coffee />, img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=300&q=80" },
              { name: "Hotels", icon: <Hotel />, img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=300&q=80" },
              { name: "Businesses", icon: <Briefcase />, img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=300&q=80" },
              { name: "Shopping", icon: <ShoppingBag />, img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=300&q=80" }
            ].map((cat, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className={`overflow-hidden cursor-pointer ${glassCardStyle}`}
              >
                <div className="h-24 w-full relative">
                  <img src={cat.img} alt={cat.name} className="object-cover w-full h-full opacity-80" />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/90 to-transparent"></div>
                </div>
                <div className="p-4 flex items-center justify-between">
                  <span className="font-semibold text-gray-800">{cat.name}</span>
                  {cat.icon}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* 3. AUTHENTICATION POP-UP (LIQUID GLASS 3D) */}
      <AnimatePresence>
        {showAuth && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-gray-900/20 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0 }}
              transition={{ type: "spring", damping: 20, stiffness: 100 }}
              className={`w-full max-w-sm p-8 relative ${glassCardStyle} border-t-2 border-white`}
            >
              <button
                onClick={() => setShowAuth(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/50 text-gray-500 hover:bg-white/80"
              >
                <X size={18} />
              </button>

              {/* Step 1: Phone Number */}
              {authStep === "phone" && (
                <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
                  <h3 className="text-2xl font-bold mb-2">Welcome to Localy</h3>
                  <p className="text-gray-500 mb-6 text-sm">Log in with your phone number</p>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="w-full p-4 mb-4 rounded-xl bg-white/50 border border-white/60 focus:outline-none focus:ring-2 focus:ring-gray-400 shadow-inner"
                  />
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setAuthStep("otp")}
                    className="w-full py-4 bg-gradient-to-r from-gray-700 to-gray-900 text-white rounded-xl font-bold shadow-lg flex justify-center items-center"
                  >
                    Send OTP <ChevronRight size={18} className="ml-2" />
                  </motion.button>
                </motion.div>
              )}

              {/* Step 2: OTP Verification */}
              {authStep === "otp" && (
                <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
                  <h3 className="text-2xl font-bold mb-2">Verify OTP</h3>
                  <p className="text-gray-500 mb-6 text-sm">We've sent a code to your number</p>
                  <div className="flex justify-between mb-6">
                    {[1, 2, 3, 4].map((i) => (
                      <input
                        key={i}
                        type="text"
                        maxLength="1"
                        className="w-14 h-14 text-center text-xl font-bold rounded-xl bg-white/50 border border-white/60 focus:outline-none shadow-inner"
                      />
                    ))}
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setAuthStep("profile")}
                    className="w-full py-4 bg-gradient-to-r from-gray-700 to-gray-900 text-white rounded-xl font-bold shadow-lg"
                  >
                    Verify
                  </motion.button>
                </motion.div>
              )}

              {/* Step 3: Setup Profile */}
              {authStep === "profile" && (
                <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
                  <h3 className="text-2xl font-bold mb-2">Complete Profile</h3>
                  <p className="text-gray-500 mb-4 text-sm">Help us serve you better</p>
                  <div className="space-y-3 mb-6">
                    <input type="text" placeholder="Full Name" className="w-full p-3 rounded-xl bg-white/50 border border-white/60 outline-none shadow-inner" />
                    <input type="email" placeholder="Email ID" className="w-full p-3 rounded-xl bg-white/50 border border-white/60 outline-none shadow-inner" />
                    <input type="text" placeholder="Full Address" className="w-full p-3 rounded-xl bg-white/50 border border-white/60 outline-none shadow-inner" />
                    <input type="text" placeholder="Pincode" className="w-full p-3 rounded-xl bg-white/50 border border-white/60 outline-none shadow-inner" />
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setAuthStep("phone");
                      setShowAuth(false);
                    }}
                    className="w-full py-4 bg-gradient-to-r from-gray-700 to-gray-900 text-white rounded-xl font-bold shadow-lg"
                  >
                    Save & Continue
                  </motion.button>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global CSS for Background Animation */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes gradient-xy {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient-xy {
          background-size: 200% 200%;
          animation: gradient-xy 15s ease infinite;
        }
      `}} />
    </div>
  );
                      }
               
