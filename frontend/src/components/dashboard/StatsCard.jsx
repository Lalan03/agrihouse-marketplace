const StatsCard = ({
  title,
  value,
  icon,
}) => {
  return (
    <div className="bg-white rounded-2xl p-6 card-shadow hover:shadow-lg transition-all duration-300 hover:-translate-y-1">

      <div className="flex items-center justify-between">

        <div>
          <p className="text-gray-500 text-sm font-medium">
            {title}
          </p>

          <h3 className="text-3xl font-bold mt-3 text-gray-800">
            {value}
          </h3>
        </div>

        <div className="w-14 h-14 rounded-xl bg-green-100 flex items-center justify-center text-green-600">
          {icon}
        </div>

      </div>

    </div>
  );
};

export default StatsCard;