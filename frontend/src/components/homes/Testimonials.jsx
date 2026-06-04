import testimonial1 from "../../assets/images/testimonials/testimonial-1.jpg";
import testimonial2 from "../../assets/images/testimonials/testimonial-2.jpg";
import testimonial3 from "../../assets/images/testimonials/testimonial-3.jpg";

const Testimonials = () => {
  const testimonials = [
    {
      image: testimonial1,
      name: "Ramesh Kumar",
      text:
        "AgriHouse helped me sell products directly to buyers.",
    },
    {
      image: testimonial2,
      name: "Priya Sharma",
      text:
        "Very easy platform with genuine farmers.",
    },
    {
      image: testimonial3,
      name: "Amit Singh",
      text:
        "Fresh products delivered at affordable prices.",
    },
  ];

  return (
    <section className="bg-green-50 section-padding">
      <div className="container-custom">
        <h2 className="text-4xl font-bold text-center mt-8">
          What People Say
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-14">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="bg-white rounded-2xl p-6 overflow-hidden card-shadow"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-84 rounded-2xl object-cover"
              />

              <h3 className="font-semibold mt-4">
                {item.name}
              </h3>

              <p className="text-gray-600 mt-3">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;