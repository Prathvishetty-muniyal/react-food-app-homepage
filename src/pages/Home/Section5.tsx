import { Link } from "react-router-dom";

import StoreIOS from "../../assets/appstore.png";
import StoreGoogle from "../../assets/googleplay.png";
import brand from "../../assets/brand-12.png";

import Brand1 from "../../assets/cutlery (1).png";
import Brand2 from "../../assets/cutlery.png";
import Brand3 from "../../assets/diet.png";
import Brand4 from "../../assets/dish.png";
import Brand5 from "../../assets/iftar.png";
import Brand6 from "../../assets/restaurant.png";
import Brand7 from "../../assets/plate.png";
import Brand8 from "../../assets/fast-food.png";

function Section5() {
  const brands = [
    Brand1,
    Brand2,
    Brand3,
    Brand4,
    Brand5,
    Brand6,
    Brand7,
    Brand8,
  ];

  return (
    <>
      {/* Download App Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-yellow-400 via-yellow-300 to-orange-300 py-20">
        
        {/* Background Blur Circle */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-white/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-orange-200/40 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col-reverse lg:flex-row items-center gap-14">

            {/* Left Content */}
            <div className="w-full lg:w-1/2 text-center lg:text-left">

              <span className="bg-black text-white px-4 py-1 rounded-full text-sm font-medium inline-block mb-5 shadow-md">
                Fast Food Delivery App
              </span>

              <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                Download Our App &
                <span className="block text-red-600">
                  Save Up To 20%
                </span>
              </h1>

              <p className="text-lg text-gray-700 leading-relaxed max-w-xl mb-8">
                Order your favorite burgers, pizza and meals instantly with
                lightning-fast delivery and exclusive app-only discounts.
              </p>

              {/* Store Buttons */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-5">
                <Link to="/">
                  <img
                    src={StoreIOS}
                    alt="App Store"
                    className="w-44 hover:scale-110 hover:-translate-y-1 duration-300 drop-shadow-2xl"
                  />
                </Link>

                <Link to="/">
                  <img
                    src={StoreGoogle}
                    alt="Google Play"
                    className="w-44 hover:scale-110 hover:-translate-y-1 duration-300 drop-shadow-2xl"
                  />
                </Link>
              </div>

              {/* Ratings */}
              <div className="flex items-center justify-center lg:justify-start gap-4 mt-10">
                <div className="flex text-yellow-600 text-2xl">
                  ★★★★★
                </div>

                <div>
                  <h4 className="font-bold text-lg">4.9 Rating</h4>
                  <p className="text-sm text-gray-700">
                    Trusted by 10k+ customers
                  </p>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="w-full lg:w-1/2 flex justify-center relative">

              {/* Glow Effect */}
              <div className="absolute w-[450px] h-[450px] bg-white/30 rounded-full blur-3xl"></div>

              <img
                src={brand}
                alt="Burger"
                className="relative z-10 w-full max-w-2xl object-contain drop-shadow-[0_25px_40px_rgba(0,0,0,0.35)] hover:scale-105 duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Brand Section */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-6">

          {/* Heading */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Trusted Food Partners
            </h2>

            <p className="text-gray-600 max-w-2xl mx-auto">
              We collaborate with top restaurant brands to deliver the best
              quality food experience to our customers.
            </p>
          </div>

          {/* Brand Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-6">

            {brands.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-6 flex items-center justify-center shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group"
              >
                <img
                  src={item}
                  alt={`brand-${index}`}
                  className="w-16 opacity-70 group-hover:opacity-100 group-hover:scale-110 transition duration-300"
                />
              </div>
            ))}

          </div>
        </div>
      </section>
    </>
  );
}

export default Section5;