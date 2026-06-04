import vegetables from "../../assets/images/categories/vegetables.png";
import fruits from "../../assets/images/categories/fruits.png";
import grains from "../../assets/images/categories/grains.png";
import dairy from "../../assets/images/categories/dairy.png";
import spices from "../../assets/images/categories/spices.png";

const Categories = () => {
  const categories = [
    {
      name: "Vegetables",
      image: vegetables,
    },
    {
      name: "Fruits",
      image: fruits,
    },
    {
      name: "Grains",
      image: grains,
    },
    {
      name: "Dairy",
      image: dairy,
    },
    {
      name: "Spices",
      image: spices,
    },
  ];

  return (
    <section className="section-padding">
      <div className="container-custom">
        <h2 className="text-4xl font-bold text-center mt-8">
          Shop By Category
        </h2>

        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 mt-14">
          {categories.map((item) => (
            <div
              key={item.name}
              className="bg-white rounded-2xl p-4 card-shadow text-center hover:-translate-y-2 transition"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-40 mx-auto rounded-2xl object-cover"
              />

              <h3 className="font-semibold mt-4">
                {item.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;