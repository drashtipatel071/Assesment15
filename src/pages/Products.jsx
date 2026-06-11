import {
  FaBox,
  FaSearch,
  FaEdit,
  FaTrash,
  FaEye,
} from "react-icons/fa";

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
  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold dark:text-white">
          Products Management
        </h1>

        <p className="text-slate-500 mt-2 dark:text-slate-300">
          Manage your inventory and products.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-3xl shadow-lg p-6">
          <h3 className="text-slate-500">
            Total Products
          </h3>

          <h2 className="text-4xl font-bold mt-2">
            320
          </h2>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6">
          <h3 className="text-slate-500">
            Categories
          </h3>

          <h2 className="text-4xl font-bold mt-2">
            12
          </h2>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6">
          <h3 className="text-slate-500">
            Low Stock
          </h3>

          <h2 className="text-4xl font-bold mt-2 text-red-500">
            8
          </h2>
        </div>
      </div>

      {/* Search */}
      <div className="
            bg-gradient-to-r
            from-blue-600
            to-indigo-600
            text-white
            rounded-3xl
            shadow-xl
            p-6
            hover:scale-105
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
            text-slate-400
            "
          />

          <input
            type="text"
            placeholder="Search products..."
            className="
            w-full
            pl-12
            pr-4
            py-3
            border
            rounded-2xl
            focus:outline-none
            focus:ring-2
            focus:ring-purple-500
            "
          />
        </div>
      </div>

      {/* Products Grid */}
      <div
        className="
        grid
        md:grid-cols-2
        xl:grid-cols-4
        gap-6
        "
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="
            bg-white
            rounded-3xl
            shadow-lg
            overflow-hidden
            hover:-translate-y-2
            hover:shadow-2xl
            transition-all
            duration-300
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
                bg-purple-100
                text-purple-700
                px-3
                py-1
                rounded-full
                text-xs
                "
              >
                {product.category}
              </span>

              <h3
                className="
                font-bold
                text-lg
                mt-3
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
                  font-bold
                  text-purple-600
                  "
                >
                  {product.price}
                </span>

                <span
                  className="
                  bg-green-100
                  text-green-700
                  px-3
                  py-1
                  rounded-full
                  text-xs
                  "
                >
                  {product.stock}
                </span>
              </div>

              <div className="flex gap-2 mt-5">
                <button
                  className="
                  flex-1
                  bg-blue-100
                  text-blue-600
                  p-3
                  rounded-xl
                  "
                >
                  <FaEye />
                </button>

                <button
                  className="
                  flex-1
                  bg-yellow-100
                  text-yellow-600
                  p-3
                  rounded-xl
                  "
                >
                  <FaEdit />
                </button>

                <button
                  className="
                  flex-1
                  bg-red-100
                  text-red-600
                  p-3
                  rounded-xl
                  "
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Products;