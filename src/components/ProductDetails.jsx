import React from "react";
import product1 from '../assets/product1.png'


const ProductDetails = () => {
  return (
    <div className="w-full bg-gray-50 min-h-screen px-4 lg:px-16 my-8 lg:my-14">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* left image */}
        <div className="lg:col-span-1">
          <div className="rounded-xl p-4 bg-white">
            <img
              src={product1}
              alt="Adidas Shoe"
              className="w-full h-96 object-contain"
            />
          </div>

          {/* Thumbnails */}
          <div className="flex gap-4 mt-4">
            {["product2.png", "product3.png", "product4.png", "product5.png"].map((img, i) => (
              <div key={i} className="w-24 h-20 rounded-lg p-2 bg-white">
                <img src={`/${img}`} className="w-full h-full object-contain" />
              </div>
            ))}
          </div>
        </div>

        {/* right product details */}
        <div>
          <h2 className="text-2xl font-semibold">Adidas Samba</h2>
          <p className="text-yellow-500 font-medium mt-1">
            ⭐ 4.5/5 (459 Reviews)
          </p>

          {/* Description */}
          <p className="text-sm text-gray-600 mt-3">
            Originally a soccer trainer, the Adidas Samba has evolved into a
            streetwear icon...
          </p>

          {/* COLORS */}
          <div className="mt-4">
            <h4 className="font-semibold mb-2">Color</h4>
            <div className="grid grid-cols-4 lg:grid-cols-6 gap-2">
              {["Red", "Green", "Blue", "Pink", "Black", "White"].map((c) => (
                <button
                  key={c}
                  className="border rounded-lg px-4 py-1 text-sm hover:bg-green-600 hover:text-white"
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* SIZE */}
          <div className="mt-4">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold mb-2">Size</h4>
              <a className="text-blue-600 text-sm cursor-pointer">
                See Size Chart
              </a>
            </div>

            <div className="grid grid-cols-4 lg:grid-cols-6 gap-2">
              {["S", "M", "L", "XL", "XXL", "XXXL"].map((size) => (
                <button
                  key={size}
                  className="border rounded-lg px-4 py-1 hover:bg-black hover:text-white"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* VARIANT */}
          <div className="mt-4">
            <h4 className="font-semibold mb-2">Variant</h4>
            <div className="flex gap-2">
              {["USA", "SG/UAE", "China", "India"].map((v) => (
                <button
                  key={v}
                  className="border rounded-lg px-4 py-1 hover:bg-black hover:text-white"
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          {/* PRICE */}
          <div className="mt-6 flex items-center gap-4">
            <p className="text-3xl font-bold text-green-600">$35.56</p>
            <p className="text-gray-500 line-through">$36.80</p>
          </div>

          {/* QUANTITY */}
          <div className="mt-4 flex items-center gap-4">
            <div className="flex items-center border rounded-lg px-4 py-2 w-32 justify-between">
              <button className="text-xl">−</button>
              <span>1</span>
              <button className="text-xl">+</button>
            </div>
          </div>

          {/* BUTTONS */}
          <div className="flex gap-4 mt-6">
            <button className="flex-1 border border-green-600 text-green-600 py-3 rounded-xl">
              Add to Cart
            </button>
            <button className="flex-1 bg-green-600 text-white py-3 rounded-xl">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
