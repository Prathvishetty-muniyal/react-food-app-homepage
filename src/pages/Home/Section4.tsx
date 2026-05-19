import PromotionImage from "../../assets/promotion1.jpeg";

function Section4() {
  return (
    <>
      {/* Promotion Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-10">
            
            {/* Image Section */}
            <div className="w-full lg:w-1/2 flex justify-center">
              <img
                src={PromotionImage}
                alt="Promotion"
                className="w-full max-w-md object-contain"
              />
            </div>

            {/* Content Section */}
            <div className="w-full lg:w-1/2 px-2 lg:px-6">
              <h2 className="text-3xl font-bold mb-4">
                Nothing brings people together like a good burger
              </h2>

              <p className="text-gray-600 mb-6 leading-relaxed">
                Semper lacus cursus porta primis ligula risus tempus and
                sagittis ipsum mauris lectus laoreet purus ipsum tempor enim
                ipsum porta justo integer ultrice aligula lectus aenean magna
                and pulvinar purus at pretium gravida
              </p>

              <ul className="space-y-4 list-disc pl-5 text-gray-700">
                <li>
                  Fringilla risus, luctus mauris orci auctor purus euismod
                  pretium purus pretium ligula rutrum tempor sapien
                </li>

                <li>
                  Quaerat sodales sapien euismod purus blandit
                </li>

                <li>
                  Nemo ipsam egestas volute turpis dolores ut aliquam quaerat
                  sodales sapien undo pretium a purus mauris
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* BG Parallax Scroll */}
      <section className="bg-fixed bg-cover bg-center bg-gray-200">
        {/* You can add background image via CSS or inline style */}
      </section>
    </>
  );
}

export default Section4;