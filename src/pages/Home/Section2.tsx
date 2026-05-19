import { Link } from "react-router-dom";
import quality from "../../assets/food-safety.png";
import Pizza from "../../assets/pizza.png";
import Delivery from "../../assets/pizza-delivery.png";

const mockData = [
  {
    image: Pizza,
    title: "Original",
    paragraph:
      "Porta semper lacus cursus, feugiat primis ultrice a ligula risus auctor an tempus feugiat dolor lacinia cubilia curae integer orci congue.",
  },

  {
    image: quality,
    title: "Quality Foods",
    paragraph:
      "Porta semper lacus cursus, feugiat primis ultrice a ligula risus auctor an tempus feugiat dolor lacinia cubilia curae integer orci congue.",
  },

  {
    image: Delivery,
    title: "Fastest Delivery",
    paragraph:
      "Porta semper lacus cursus, feugiat primis ultrice a ligula risus auctor an tempus feugiat dolor lacinia cubilia curae integer orci congue.",
  },
];

function Section2() {
  return (
    <>

      {/* Top Section */}
      <section className="py-20 px-6 bg-white">

        <div className="max-w-4xl mx-auto text-center">

          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            The burger tastes better when you eat it with your family
          </h2>

          <p className="text-gray-600 text-lg leading-8 mt-6 mb-10">
            Porta semper lacus cursus, feugiat primis ultrice a ligula risus
            auctor an tempus feugiat dolor lacinia cubilia curae integer orci
            congue and metus integer primis in integer metus.
          </p>

          <Link
            to="/"
            className="inline-block bg-yellow-400 text-black px-10 py-4 rounded-full font-bold text-lg hover:bg-yellow-300 hover:scale-105 transition duration-300 shadow-lg"
          >
            Explore Full Menu
          </Link>

        </div>

      </section>

      {/* Cards Section */}
      <section className="bg-gray-100 py-20 px-6">

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

          {mockData.map((cardData, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl p-10 text-center shadow-lg hover:shadow-2xl hover:-translate-y-3 transition duration-500"
            >

              {/* Icon */}
              <div className="flex justify-center mb-6">

                <img
                  src={cardData.image}
                  alt={cardData.title}
                  className="w-28 h-28 object-contain"
                />

              </div>

              {/* Title */}
              <h4 className="text-2xl font-bold text-gray-900 mb-4">
                {cardData.title}
              </h4>

              {/* Paragraph */}
              <p className="text-gray-600 leading-8 text-base">
                {cardData.paragraph}
              </p>

            </div>

          ))}

        </div>

      </section>

    </>
  );
}

export default Section2;