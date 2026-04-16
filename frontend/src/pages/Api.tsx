import { useState } from "react";

import ApiKeys from "./ApiKeys";
import Usage from "../components/settings/Usages";
import Access from "../components/settings/Access";


export default function Settings() {
  const [tab, setTab] = useState("api");

  const tabs = [
   
    { id: "api", label: "API Keys" },
    { id: "usage", label: "Usage" },
    { id: "access", label: "Access" },
    
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Settings</h1>

      {/* Tabs */}
      <div className="flex gap-6 border-b mb-6">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`pb-2 ${
              tab === t.id
                ? "border-b-2 border-blue-500 font-semibold"
                : "text-gray-500"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Content */}
     
      {tab === "api" && <ApiKeys />}
      {tab === "usage" && <Usage />}
      {tab === "access" && <Access />}
     
    </div>
  );
}