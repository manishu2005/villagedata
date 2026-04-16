import { useState } from "react";

const EXAMPLES = {
  cURL: `curl -X GET "https://api.villagedata.in/v1/villages" \\
  -H "x-api-key: YOUR_API_KEY" \\
  -H "x-api-secret: YOUR_API_SECRET"`,
  
  JavaScript: `const response = await fetch("https://api.villagedata.in/v1/villages", {
  headers: {
    "x-api-key": "YOUR_API_KEY",
    "x-api-secret": "YOUR_API_SECRET"
  }
});
const data = await response.json();`,
  
  Python: `import requests

url = "https://api.villagedata.in/v1/villages"
headers = {
    "x-api-key": "YOUR_API_KEY",
    "x-api-secret": "YOUR_API_SECRET"
}

response = requests.get(url, headers=headers)
print(response.json())`,

  PHP: `$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, "https://api.villagedata.in/v1/villages");
curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "x-api-key: YOUR_API_KEY",
    "x-api-secret: YOUR_API_SECRET"
]);
$result = curl_exec($ch);`
};

export default function CodeExamples() {
  const [activeTab, setActiveTab] = useState<keyof typeof EXAMPLES>("cURL");

  return (
    <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg border border-gray-800">
      <div className="flex border-b border-gray-800 bg-gray-800/50">
        {Object.keys(EXAMPLES).map((lang) => (
          <button
            key={lang}
            onClick={() => setActiveTab(lang as any)}
            className={`px-4 py-2 text-xs font-bold transition-colors ${
              activeTab === lang ? "text-blue-400 border-b-2 border-blue-400 bg-gray-900" : "text-gray-400 hover:text-gray-200"
            }`}
          >
            {lang}
          </button>
        ))}
      </div>
      <div className="p-4 overflow-x-auto">
        <pre className="text-sm font-mono text-blue-100">
          <code>{EXAMPLES[activeTab]}</code>
        </pre>
      </div>
    </div>
  );
}