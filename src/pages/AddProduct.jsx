import { useForm } from "react-hook-form";
import { useCallback } from "react";
import {
  FaBox,
  FaDollarSign,
  FaImage,
  FaTags,
} from "react-icons/fa";

const AddProduct = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = useCallback((data) => {
    console.log(data);
    alert("Product Added Successfully!");
    reset();
  }, [reset]);

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div>
        <h1 className="text-4xl font-bold dark:text-white">
          Add New Product
        </h1>

        <p className="text-slate-500 mt-2 dark:text-slate-300">
          Create and manage products for your store.
        </p>
      </div>

      {/* Form Card */}
      <div
        className="
        bg-sky-50
        dark:bg-sky-900
        dark:text-white
        rounded-3xl
        shadow-lg
        p-8
        "
      >
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6"
        >

          {/* Product Name */}
          <div>
            <label className="font-semibold mb-2 block">
              Product Name
            </label>

            <div className="relative">
              <FaBox
                className="
                absolute
                left-4
                top-4
                text-slate-400
                "
              />

              <input
                type="text"
                placeholder="Enter product name"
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
                {...register("name", {
                  required: "Product name is required",
                })}
              />
            </div>

            {errors.name && (
              <p className="text-red-500 mt-2">
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 gap-6">

            {/* Price */}
            <div>
              <label className="font-semibold mb-2 block">
                Price
              </label>

              <div className="relative">
                <FaDollarSign
                  className="
                  absolute
                  left-4
                  top-4
                  text-slate-400
                  "
                />

                <input
                  type="number"
                  placeholder="Enter price"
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
                  {...register("price", {
                    required: "Price is required",
                  })}
                />
              </div>

              {errors.price && (
                <p className="text-red-500 mt-2">
                  {errors.price.message}
                </p>
              )}
            </div>

            {/* Category */}
            <div>
              <label className="font-semibold mb-2 block">
                Category
              </label>

              <div className="relative">
                <FaTags
                  className="
                  absolute
                  left-4
                  top-4
                  text-slate-400
                  "
                />

                <select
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
                  {...register("category", {
                    required: "Category is required",
                  })}
                >
                  <option value="">
                    Select Category
                  </option>

                  <option>
                    Electronics
                  </option>

                  <option>
                    Fashion
                  </option>

                  <option>
                    Watches
                  </option>

                  <option>
                    Accessories
                  </option>
                </select>
              </div>

              {errors.category && (
                <p className="text-red-500 mt-2">
                  {errors.category.message}
                </p>
              )}
            </div>
          </div>

          {/* Image URL */}
          <div>
            <label className="font-semibold mb-2 block">
              Product Image URL
            </label>

            <div className="relative">
              <FaImage
                className="
                absolute
                left-4
                top-4
                text-slate-400
                "
              />

              <input
                type="text"
                placeholder="https://example.com/image.jpg"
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
                {...register("image")}
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="font-semibold mb-2 block">
              Description
            </label>

            <textarea
              rows="5"
              placeholder="Enter product description..."
              className="
              w-full
              border
              rounded-2xl
              p-4
              focus:outline-none
              focus:ring-2
              focus:ring-purple-500
              "
              {...register("description")}
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <button
              type="submit"
              className="
              bg-gradient-to-r
              from-purple-600
              to-pink-500
              text-white
              px-8
              py-3
              rounded-2xl
              font-semibold
              hover:scale-105
              transition
              shadow-lg
              "
            >
              Save Product
            </button>

            <button
              type="button"
              onClick={() => reset()}
              className="
              border
              px-8
              py-3
              rounded-2xl
              hover:bg-slate-100
              transition
              "
            >
              Reset
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default AddProduct;