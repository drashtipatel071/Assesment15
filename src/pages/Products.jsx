import {
  FaSearch,
  FaEdit,
  FaTrash,
  FaEye,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Apple Watch Ultra",
    category: "Watches",
    price: "$899",
    stock: "In Stock",
    image:
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400",
  },
  {
    id: 2,
    name: "iPhone 16 Pro",
    category: "Electronics",
    price: "$1299",
    stock: "In Stock",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
  },
  {
    id: 3,
    name: "Nike Air Max",
    category: "Fashion",
    price: "$199",
    stock: "Low Stock",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
  },
  {
    id: 4,
    name: "Gaming Headset",
    category: "Accessories",
    price: "$149",
    stock: "In Stock",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
  },
];

const Products = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >

      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-4xl font-extrabold tracking-tight dark:text-white drop-shadow-md">
          Products Management
        </h1>

        <p className="text-slate-500 mt-2 dark:text-slate-300">
          Manage your inventory and products.
        </p>
      </motion.div>

      {/* Statistics */}
      <motion.div variants={itemVariants} className="grid md:grid-cols-3 gap-6">
        <motion.div whileHover={{ y: -5, scale: 1.02 }} className="glass-card-premium rounded-[24px] p-6">
          <h3 className="text-slate-500 font-medium uppercase text-sm tracking-wide">
            Total Products
          </h3>
          <h2 className="text-4xl font-bold mt-2 dark:text-white">
            320
          </h2>
        </motion.div>

        <motion.div whileHover={{ y: -5, scale: 1.02 }} className="glass-card-premium rounded-[24px] p-6">
          <h3 className="text-slate-500 font-medium uppercase text-sm tracking-wide">
            Categories
          </h3>
          <h2 className="text-4xl font-bold mt-2 dark:text-white">
            12
          </h2>
        </motion.div>

        <motion.div whileHover={{ y: -5, scale: 1.02 }} className="glass-card-premium rounded-[24px] p-6">
          <h3 className="text-slate-500 font-medium uppercase text-sm tracking-wide">
            Low Stock
          </h3>
          <h2 className="text-4xl font-bold mt-2 text-neon-pink">
            8
          </h2>
        </motion.div>
      </motion.div>

      {/* Search */}
      <motion.div variants={itemVariants} className="
            bg-gradient-to-r
            from-neon-blue
            to-neon-purple
            text-white
            rounded-[24px]
            shadow-neon
            p-6
            hover:scale-[1.02]
            transition-all
            duration-300
            ">
        <div className="relative">
          <FaSearch
            className="
            absolute
            left-4
            top-1/2
            -translate-y-1/2
            text-white/70
            "
          />

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products..."
            className="
            w-full
            pl-12
            pr-4
            py-3
            border
            border-white/20
            bg-white/10
            backdrop-blur-md
            text-white
            placeholder-white/50
            rounded-2xl
            focus:outline-none
            focus:bg-white/20
            transition-all
            "
          />
        </div>
      </motion.div>

      {/* Products Grid */}
      <motion.div
        variants={itemVariants}
        className="
        grid
        md:grid-cols-2
        xl:grid-cols-4
        gap-6
        "
      >
        {filteredProducts.map((product) => (
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -8, scale: 1.02 }}
            key={product.id}
            className="
            glass-card-premium
            rounded-[24px]
            overflow-hidden
            "
          >
            <img
              src={product.image}
              alt={product.name}
              className="
              w-full
              h-52
              object-cover
              "
            />

            <div className="p-5">
              <span
                className="
                bg-neon-purple/20
                text-neon-purple
                dark:text-purple-300
                px-3
                py-1
                rounded-full
                text-xs
                font-semibold
                "
              >
                {product.category}
              </span>

              <h3
                className="
                font-bold
                text-lg
                mt-3
                dark:text-white
                "
              >
                {product.name}
              </h3>

              <div
                className="
                flex
                justify-between
                items-center
                mt-4
                "
              >
                <span
                  className="
                  text-2xl
                  font-extrabold
                  text-neon-purple
                  drop-shadow-sm
                  "
                >
                  {product.price}
                </span>

                <span
                  className="
                  bg-neon-blue/20
                  text-neon-blue
                  dark:text-blue-300
                  px-3
                  py-1
                  rounded-full
                  text-xs
                  font-semibold
                  "
                >
                  {product.stock}
                </span>
              </div>

              <div className="flex gap-2 mt-5">
                <button
                  className="
                  flex-1
                  flex
                  justify-center
                  items-center
                  bg-blue-500/10
                  text-blue-500
                  hover:bg-blue-500/20
                  dark:bg-blue-500/20
                  dark:text-blue-400
                  dark:hover:bg-blue-500/30
                  p-3
                  rounded-xl
                  transition
                  "
                >
                  <FaEye />
                </button>

                <button
                  className="
                  flex-1
                  flex
                  justify-center
                  items-center
                  bg-yellow-500/10
                  text-yellow-600
                  hover:bg-yellow-500/20
                  dark:bg-yellow-500/20
                  dark:text-yellow-400
                  dark:hover:bg-yellow-500/30
                  p-3
                  rounded-xl
                  transition
                  "
                >
                  <FaEdit />
                </button>

                <button
                  className="
                  flex-1
                  flex
                  justify-center
                  items-center
                  bg-neon-pink/10
                  text-neon-pink
                  hover:bg-neon-pink/20
                  dark:bg-neon-pink/20
                  dark:text-pink-400
                  dark:hover:bg-neon-pink/30
                  p-3
                  rounded-xl
                  transition
                  "
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

    </motion.div>
  );
};

export default Products;