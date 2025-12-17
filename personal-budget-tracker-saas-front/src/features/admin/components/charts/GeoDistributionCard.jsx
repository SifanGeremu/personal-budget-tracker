import React from "react";
import { MapPin } from "lucide-react";

const FlagStatsItem = ({ flag, country, users, percentage }) => (
  <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
    <div className="flex items-center gap-3">
      <span className="text-2xl">{flag}</span>
      <div>
        <p className="font-medium text-gray-900">{country}</p>
        <p className="text-sm text-gray-500">{users} users</p>
      </div>
    </div>
    <div className="text-right">
      <p className="font-bold text-gray-900">{percentage}%</p>
      <div className="w-16 bg-gray-200 rounded-full h-2 mt-1">
        <div
          className="bg-gradient-to-r from-purple-600 to-indigo-600 h-2 rounded-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  </div>
);

const data = [
  { flag: "🇺🇸", country: "United States", users: 2847, percentage: 45.2 },
  { flag: "🇬🇧", country: "United Kingdom", users: 1523, percentage: 24.1 },
  { flag: "🇨🇦", country: "Canada", users: 892, percentage: 14.2 },
  { flag: "🇦🇺", country: "Australia", users: 634, percentage: 10.1 },
  { flag: "🇩🇪", country: "Germany", users: 401, percentage: 6.4 },
];

const GeoDistributionCard = () => (
  <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300">
    <div className="flex items-center justify-between mb-6">
      <h3 className="text-xl font-bold text-gray-900">Geographic Distribution</h3>
      <MapPin className="h-5 w-5 text-gray-400" />
    </div>
    <div className="space-y-4">
      {data.map((item, idx) => (
        <FlagStatsItem key={idx} {...item} />
      ))}
    </div>
  </div>
);

export default GeoDistributionCard;



