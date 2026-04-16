import { useState } from "react";
import axios from "axios";
import { BarChart3, Activity, ShieldCheck, Zap } from "lucide-react";

const endpoints = [
  { 
    name: "Get Villages", 
    path: "/villages", 
    method: "GET", 
    description: "Fetch a paginated list of all villages within the dataset.",
    params: ["limit", "offset", "stateId"],
    response: { 
      data: [{ id: 1, name: "Village Name", state: "State Name" }], 
      status: "success" 
    }
  },
  { 
    name: "Search Villages", 
    path: "/search", 
    method: "GET", 
    description: "Perform a full-text search across villages using names or census codes.",
    params: ["q"],
    response: { count: 1, results: [] }
  },
];


export default function ApiDocs() {
  const [apiKey, setApiKey] = useState("");
  const [apiSecret, setApiSecret] = useState("");
  const [response, setResponse] = useState<any>(null);
  const [activeEndpoint, setActiveEndpoint] = useState(endpoints[0]);
  const [tab, setTab] = useState("curl");
  const [loading, setLoading] = useState(false);
  

  const callAPI = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/v1${activeEndpoint.path}`, {
        headers: { "x-api-key": apiKey, "x-api-secret": apiSecret },
      });
      setResponse(res.data);
    } catch (err: any) {
      setResponse(err.response?.data || { error: "Failed to fetch" });
    } finally {
      setLoading(false);
    }
  };

  const getCodeSnippet = (lang: string) => {
    const url = `http://localhost:5000/api/v1${activeEndpoint.path}`;
    const snippets: Record<string, string> = {
      curl: `curl -X GET "${url}" \\\n  -H "x-api-key: ${apiKey || 'YOUR_KEY'}" \\\n  -H "x-api-secret: ${apiSecret || 'YOUR_SECRET'}"`,
      js: `import axios from 'axios';\n\nconst { data } = await axios.get("${url}", {\n  headers: {\n    "x-api-key": "${apiKey || 'YOUR_KEY'}",\n    "x-api-secret": "${apiSecret || 'YOUR_SECRET'}"\n  }\n});`,
      python: `import requests\n\nheaders = {\n  "x-api-key": "${apiKey || 'YOUR_KEY'}",\n  "x-api-secret": "${apiSecret || 'YOUR_SECRET'}"\n}\n\nresponse = requests.get("${url}", headers=headers)\nprint(response.json())`,
      php: `<?php\n$ch = curl_init();\ncurl_setopt($ch, CURLOPT_URL, "${url}");\ncurl_setopt($ch, CURLOPT_HTTPHEADER, [\n  "x-api-key: ${apiKey || 'YOUR_KEY'}",\n  "x-api-secret: ${apiSecret || 'YOUR_SECRET'}"\n]);\n$res = curl_exec($ch); ?>`
    };
    return snippets[lang];
  };

  return (
    <div className="min-h-screen bg-[#0d1117] text-gray-300 flex font-sans">
      
      {/* Sidebar Navigation */}
      <aside className="w-72 bg-[#161b22] border-r border-gray-800 flex flex-col">
        <div className="p-6 border-b border-gray-800">
          <h2 className="text-white font-bold text-lg flex items-center gap-2">
            <span className="text-blue-500">⚡</span> API Reference
          </h2>
        </div>
        
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          <p className="text-xs font-bold text-gray-500 uppercase px-2 mb-2">Endpoints</p>
          {endpoints.map((ep) => (
            <button
              key={ep.path}
              onClick={() => { setActiveEndpoint(ep); setResponse(null); }}
              className={`w-full text-left px-3 py-2 rounded-md text-sm transition-all ${
                activeEndpoint.path === ep.path 
                ? "bg-blue-600/10 text-blue-400 border border-blue-600/20" 
                : "hover:bg-gray-800"
              }`}
            >
              <span className="text-[10px] font-bold mr-2 text-green-500">GET</span>
              {ep.name}
            </button>
          ))}
        </nav>
      </aside>

      {/*  Main Content Area */}
      <main className="flex-1 overflow-y-auto p-12">
        <div className="max-w-4xl mx-auto space-y-12">
          
          {/* Section 1: Intro */}
          <section>
            <h1 className="text-4xl font-bold text-white mb-4">{activeEndpoint.name}</h1>
            <p className="text-lg text-gray-400">{activeEndpoint.description}</p>
          </section>

          {/* Section 2: Quick Start Guide */}
          <div className="bg-blue-900/10 border border-blue-500/20 p-6 rounded-xl">
            <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
              🚀 Quick Start Guide
            </h3>
            <ol className="text-sm space-y-2 list-decimal list-inside text-gray-400">
              <li>Copy your <span className="text-blue-400">API Key</span> from the Dashboard.</li>
              <li>Enter your credentials in the <span className="text-white font-medium">Try It Out</span> section below.</li>
              <li>Execute the request to see live data from your account.</li>
            </ol>
          </div>

          {/* Section 3: Interactive Playground */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h3 className="text-white font-semibold">Parameters</h3>
              <div className="border border-gray-800 rounded-lg overflow-hidden">
                <table className="w-full text-sm text-left">
                  <thead className="bg-[#161b22] text-gray-500">
                    <tr>
                      <th className="px-4 py-2">Name</th>
                      <th className="px-4 py-2">Required</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800">
                    {activeEndpoint.params.map(p => (
                      <tr key={p}>
                        <td className="px-4 py-3 font-mono text-blue-400">{p}</td>
                        <td className="px-4 py-3 text-xs text-gray-500">Optional</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="space-y-3">
                <h3 className="text-white font-semibold">Authentication</h3>
                <input
                  placeholder="X-API-KEY"
                  className="w-full bg-[#161b22] border border-gray-700 p-2.5 rounded text-sm focus:border-blue-500 outline-none"
                  value={apiKey} onChange={e => setApiKey(e.target.value)}
                />
                <input
                  placeholder="X-API-SECRET"
                  type="password"
                  className="w-full bg-[#161b22] border border-gray-700 p-2.5 rounded text-sm focus:border-blue-500 outline-none"
                  value={apiSecret} onChange={e => setApiSecret(e.target.value)}
                />
                <button
                  onClick={callAPI}
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-500 text-white py-2 rounded font-bold transition-all disabled:opacity-50"
                >
                  {loading ? "Calling API..." : "Try It Out"}
                </button>
              </div>
            </div>

            {/* Code & Response Panel */}
            <div className="bg-[#161b22] rounded-xl border border-gray-800 flex flex-col overflow-hidden h-[500px]">
              <div className="flex border-b border-gray-800 bg-[#0d1117]/50">
                {["curl", "js", "python", "php"].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`px-4 py-2 text-xs font-bold uppercase transition-all ${
                      tab === t ? "text-blue-400 border-b-2 border-blue-400 bg-blue-400/5" : "text-gray-500 hover:text-gray-300"
                    }`}
                  >
                    {t === "js" ? "JavaScript" : t}
                  </button>
                ))}
              </div>

              <div className="p-4 flex-1 overflow-auto font-mono text-[13px] leading-relaxed relative">
                 <button 
                  onClick={() => { navigator.clipboard.writeText(getCodeSnippet(tab)); alert('Copied!')}}
                  className="absolute top-2 right-2 text-[10px] bg-gray-800 hover:bg-gray-700 text-gray-400 px-2 py-1 rounded"
                >
                  Copy
                </button>
                <pre className="text-blue-300">{getCodeSnippet(tab)}</pre>
                
                {response && (
                  <div className="mt-8 border-t border-gray-800 pt-4">
                    <p className="text-[10px] uppercase font-bold text-gray-500 mb-2">Live Response</p>
                    <pre className="text-green-400">{JSON.stringify(response, null, 2)}</pre>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Section 4: Schema Documentation */}
          <section className="pt-8 border-t border-gray-800">
            <h3 className="text-white font-semibold mb-4">Response Schema</h3>
            <div className="bg-[#161b22] p-4 rounded-lg font-mono text-sm text-gray-400">
              <pre>{JSON.stringify(activeEndpoint.response, null, 2)}</pre>
            </div>
          </section>


        </div>
      </main>
    </div>
  );
}