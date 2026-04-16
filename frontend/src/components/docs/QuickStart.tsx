export default function QuickStart() {
  const steps = [
    { title: "Generate Keys", desc: "Navigate to API Keys and create your first production key." },
    { title: "Test Connection", desc: "Use cURL or our Interactive Docs to make your first request." },
    { title: "Integrate", desc: "Copy the code snippets into your application's service layer." },
    { title: "Scale", desc: "Monitor your limits and upgrade your plan as your traffic grows." }
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-gray-800">🚀 Quick Start Guide</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {steps.map((step, i) => (
          <div key={i} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm relative">
            <span className="absolute -top-3 -left-3 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm shadow-md">
              {i + 1}
            </span>
            <h3 className="font-bold text-sm mt-2">{step.title}</h3>
            <p className="text-xs text-gray-500 mt-1 leading-relaxed">{step.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}