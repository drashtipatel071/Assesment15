import { memo, useEffect, useState } from "react";
import { motion } from "framer-motion";

const StatCard = ({ title, value, icon, color }) => {
  // Simple number animation logic
  const [count, setCount] = useState(0);
  const numericValue = parseInt(value.toString().replace(/[^0-9]/g, ''), 10) || 0;
  // Try to extract prefix/suffix naively
  const prefixMatch = value.toString().match(/^[^0-9]+/);
  const suffixMatch = value.toString().match(/[^0-9]+$/);
  const prefix = prefixMatch ? prefixMatch[0] : '';
  const suffix = suffixMatch ? suffixMatch[0] : '';

  useEffect(() => {
    if (numericValue === 0) return;
    let start = 0;
    const duration = 1500;
    const increment = numericValue / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= numericValue) {
        setCount(numericValue);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [numericValue]);

  const displayValue = numericValue ? `${prefix}${count.toLocaleString()}${suffix}` : value;

  return (
    <motion.div
      whileHover={{
        y: -10,
        scale: 1.02,
        rotateX: 5,
        rotateY: -5,
      }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`
        ${color}
        rounded-[24px]
        p-6
        text-white
        shadow-premium
        cursor-pointer
        relative
        overflow-hidden
        border
        border-white/20
        backdrop-blur-xl
      `}
      style={{ perspective: 1000 }}
    >
      {/* Glossy overlay for advanced mode */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/20 to-transparent opacity-50 pointer-events-none" />
      
      <div className="flex justify-between items-center relative z-10">
        <div>
          <p className="opacity-90 font-medium tracking-wide uppercase text-sm mb-1">{title}</p>
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl font-extrabold tracking-tight drop-shadow-md"
          >
            {displayValue}
          </motion.h2>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
          className="text-5xl opacity-90 drop-shadow-lg"
        >
          {icon}
        </motion.div>
      </div>

      {/* Decorative circle */}
      <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none" />
    </motion.div>
  );
};

export default memo(StatCard);