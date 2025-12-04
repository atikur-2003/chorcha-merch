import { useState } from "react";

export default function ProductTabs() {
  const [active, setActive] = useState("specifications");

  const tabs = [
    { id: "specifications", label: "Specifications" },
    { id: "description", label: "Description" },
    { id: "reviews", label: "Reviews(430)" },
    
  ];

  const specs = Array(8).fill({
    title: "Material",
    value: "Leather Brazil Waterproof 0.2 Inch",
  });

  return (
    <div className="w-full mt-10 bg-white px-4 lg:px-20 rounded-xl border">

      {/* ========== TAB HEADERS ========== */}
      <div className="flex gap-8 border-b">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className={`pb-3 text-sm font-medium relative
              ${active === tab.id ? "text-black" : "text-gray-500"}`}
          >
            {tab.label}

            {active === tab.id && (
              <span className="absolute left-0 bottom-0 h-[2px] w-full bg-green-600 rounded-full"></span>
            )}
          </button>
        ))}
      </div>

      {/* ========== TAB CONTENT AREA ========== */}
      <div className="mt-6">

        {/* ======= SPECIFICATIONS ======= */}
        {active === "specifications" && (
          <div className="border rounded-xl overflow-hidden">
            {specs.map((item, index) => (
              <div
                key={index}
                className={`grid grid-cols-2 p-4 text-sm 
                  ${index % 2 === 1 ? "bg-gray-100" : "bg-white"}`}
              >
                <p className="font-medium">{item.title}.</p>
                <p className="text-gray-600">{item.value}</p>
              </div>
            ))}
          </div>
        )}

        {/* ======= DESCRIPTION ======= */}
        {active === "description" && (
          <p className="text-gray-700 text-sm leading-6">
            This product is crafted with premium leather materials and waterproof technology...
          </p>
        )}

        {/* ======= REVIEWS ======= */}
        {active === "reviews" && (
          <p className="text-gray-600 text-sm">
            430 Reviews will be shown here.
          </p>
        )}

        {/* ======= FAQ ======= */}
        {active === "faq" && (
          <p className="text-gray-600 text-sm">
            Frequently asked questions will appear here.
          </p>
        )}
      </div>
    </div>
  );
}
