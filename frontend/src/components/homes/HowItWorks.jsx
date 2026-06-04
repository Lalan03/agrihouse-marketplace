import {
  FaUserPlus,
  FaStore,
  FaHandshake,
  FaRupeeSign,
} from "react-icons/fa";

const HowItWorks = () => {
  const steps = [
    {
      title: "Register",
      icon: <FaUserPlus />,
    },
    {
      title: "Sell Products",
      icon: <FaStore />,
    },
    {
      title: "Connect Buyers",
      icon: <FaHandshake />,
    },
    {
      title: "Earn More",
      icon: <FaRupeeSign />,
    },
  ];

  return (
    <section className="section-padding">
      <div className="container-custom">
        <h2 className="text-4xl font-bold text-center mt-8">
          How It Works
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">
          {steps.map((step) => (
            <div
              key={step.title}
              className="bg-white rounded-2xl p-8 text-center card-shadow"
            >
              <div className="text-6xl text-green-600 flex justify-center">
                {step.icon}
              </div>

              <h3 className="text-xl font-semibold mt-5">
                {step.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;