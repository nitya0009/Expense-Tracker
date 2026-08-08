import React from "react";

function StatCard({
  icon: Icon,
  title,
  value,
  subtitle,
  bgColor,
  iconColor,
}) {
  return (
    <div
      className={`${bgColor} rounded-2xl p-5 text-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1`}
    >
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="text-sm font-medium opacity-90">
            {title}
          </p>

          <h3 className="text-3xl font-bold mt-2">
            {value}
          </h3>

          {subtitle && (
            <p className="text-xs opacity-80 mt-1">
              {subtitle}
            </p>
          )}
        </div>

        <div
          className={`${iconColor} p-3 rounded-xl shadow-md`}
        >
          <Icon className="w-6 h-6" strokeWidth={2.5} />
        </div>
      </div>
    </div>
  );
}

export default StatCard;