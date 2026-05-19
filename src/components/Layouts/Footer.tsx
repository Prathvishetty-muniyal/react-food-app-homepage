import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Footer() {
  // Scroll State
  const [isVisible, setIsVisible] = useState(false);

  // Scroll To Top
  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Show Button on Scroll
  const listenToScroll = () => {
    const heightToHidden = 250;
    const windowScroll =
      document.body.scrollTop || document.documentElement.scrollTop;

    setIsVisible(windowScroll > heightToHidden);
  };

  useEffect(() => {
    window.addEventListener("scroll", listenToScroll);

    return () => {
      window.removeEventListener("scroll", listenToScroll);
    };
  }, []);

  return (
    <>
      {/* Footer */}
      <footer className="bg-black text-white pt-16 pb-8 relative overflow-hidden">

        {/* Background Blur */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-red-500/10 blur-3xl rounded-full"></div>
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-yellow-500/10 blur-3xl rounded-full"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">

          {/* Top Footer */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center lg:text-left">

            {/* Location */}
            <div>
              <h5 className="text-2xl font-bold mb-5 text-yellow-400">
                Location
              </h5>

              <p className="text-gray-300 mb-2">
                5505 Waterford District
              </p>

              <p className="text-gray-300 mb-2">
                Dr, Miami, FL 33126
              </p>

              <p className="text-gray-300">
                United States
              </p>
            </div>

            {/* Working Hours */}
            <div>
              <h5 className="text-2xl font-bold mb-5 text-yellow-400">
                Working Hours
              </h5>

              <p className="text-gray-300 mb-2">
                Mon-Fri: 9:00AM - 10:00PM
              </p>

              <p className="text-gray-300 mb-2">
                Saturday: 10:00AM - 8:30PM
              </p>

              <p className="text-gray-300">
                Sunday: 12:00PM - 5:00PM
              </p>
            </div>

            {/* Order Now */}
            <div>
              <h5 className="text-2xl font-bold mb-5 text-yellow-400">
                Order Now
              </h5>

              <p className="text-gray-300 mb-3">
                Quaerat neque purus ipsum
              </p>

              <Link
                to="tel:9998887777"
                className="text-2xl font-semibold text-red-500 hover:text-yellow-400 duration-300"
              >
                999-888-7777
              </Link>
            </div>

            {/* Social Media */}
            <div>
              <h5 className="text-2xl font-bold mb-5 text-yellow-400">
                Follow Us
              </h5>

              <p className="text-gray-300 mb-5">
                Quaerat neque purus ipsum
              </p>

              <div className="flex justify-center lg:justify-start gap-4">

                <Link
                  to="/"
                  className="w-12 h-12 rounded-full bg-white/10 hover:bg-blue-600 flex items-center justify-center text-xl duration-300"
                >
                  <i className="bi bi-facebook"></i>
                </Link>

                <Link
                  to="/"
                  className="w-12 h-12 rounded-full bg-white/10 hover:bg-sky-500 flex items-center justify-center text-xl duration-300"
                >
                  <i className="bi bi-twitter"></i>
                </Link>

                <Link
                  to="/"
                  className="w-12 h-12 rounded-full bg-white/10 hover:bg-pink-500 flex items-center justify-center text-xl duration-300"
                >
                  <i className="bi bi-instagram"></i>
                </Link>

                <Link
                  to="/"
                  className="w-12 h-12 rounded-full bg-white/10 hover:bg-red-600 flex items-center justify-center text-xl duration-300"
                >
                  <i className="bi bi-youtube"></i>
                </Link>

              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-white/10 my-10"></div>

          {/* Bottom Footer */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-5 text-center">

            <p className="text-gray-400">
              © 2025{" "}
              <span className="text-yellow-400 font-semibold">
                CODE4EDUCATION
              </span>{" "}
              . All Rights Reserved
            </p>

            <div className="flex flex-wrap items-center justify-center gap-6">
              <Link
                to="/"
                className="text-gray-400 hover:text-yellow-400 duration-300"
              >
                About Us
              </Link>

              <Link
                to="/"
                className="text-gray-400 hover:text-yellow-400 duration-300"
              >
                Terms Of Use
              </Link>

              <Link
                to="/"
                className="text-gray-400 hover:text-yellow-400 duration-300"
              >
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll To Top Button */}
      {isVisible && (
        <button
          onClick={scrollTop}
          className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-red-500 hover:bg-yellow-400 text-white text-2xl shadow-2xl flex items-center justify-center transition-all duration-300 z-50 animate-bounce"
        >
          <i className="bi bi-arrow-up"></i>
        </button>
      )}
    </>
  );
}

export default Footer;