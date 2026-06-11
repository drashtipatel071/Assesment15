import { memo } from "react";
import { motion } from "framer-motion";

const StatCard = ({ title, value, icon, color }) => {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.03,
      }}
      whileTap={{ scale: 0.98 }}
      className={`
        ${color}
        rounded-3xl
        p-6
        text-white
        shadow-xl
        cursor-pointer
      `}
    >
      <div className="flex justify-between items-center">
        <div>
          <p className="opacity-80">{title}</p>
          <h2 className="text-4xl font-bold mt-2">{value}</h2>
        </div>

        <div className="text-5xl opacity-80">
          {icon}
        </div>
      </div>
    </motion.div>
  );
};

export default memo(StatCard);