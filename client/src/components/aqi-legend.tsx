import { AQI_CATEGORIES } from "@/lib/constants";

export default function AqiLegend() {
  const categories = Object.values(AQI_CATEGORIES);

  return (
    <div className="bg-gray-50 dark:bg-gray-800 p-4">
      <h4 className="font-medium text-gray-900 dark:text-white mb-2">AQI Scale</h4>
      <div className="flex flex-wrap gap-2 text-xs">
        {categories.map((category) => (
          <div key={category.label} className="flex items-center space-x-1">
            <div className={`w-4 h-4 ${category.color} rounded`} />
            <span className="text-gray-700 dark:text-gray-300">
              {category.label} ({category.min}-{category.max === 999 ? '500+' : category.max})
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
