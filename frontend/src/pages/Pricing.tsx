const plans = [
  {
    name: "Free",
    price: "$0",
    requests: "5,000/day",
    features: ["Single state access"],
  },
  {
    name: "Premium",
    price: "$49",
    requests: "50,000/day",
    features: ["Up to 5 states"],
  },
  {
    name: "Pro",
    price: "$199",
    requests: "300,000/day",
    features: ["All states", "Priority support"],
  },
  {
    name: "Unlimited",
    price: "$499",
    requests: "1,000,000/day",
    features: ["All states", "SLA", "Dedicated support"],
  },
];

export default function Pricing({ currentPlan = "Free" }) {
  const handleUpgrade = (planName:String) => {
    // This is where you'd call your API: api.post('/user/upgrade', { planName })
    console.log(`Requesting upgrade to: ${planName}`);
    alert(`Upgrade request for ${planName} sent to admin!`);
  };

  return (
    <div className="bg-gray-50 py-12 px-6">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-900">Choose Your Data Plan</h1>
        <p className="text-gray-500 mt-2">Scale your village data access as your business grows.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {plans.map((p) => {
          // 🔥 Calculate status inside the map so it applies to each specific card
          const isCurrent = currentPlan.toLowerCase() === p.name.toLowerCase();

          return (
            <div key={p.name} className={`
              relative p-6 rounded-2xl border transition-all 
              ${p.name === 'Pro' ? 'bg-white border-blue-500 shadow-xl scale-105 z-10' : 'bg-white border-gray-200 shadow-sm'}
            `}>
              {p.name === 'Pro' && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase">
                  Most Popular
                </span>
              )}
              
              <h2 className="text-xl font-bold text-gray-800">{p.name}</h2>
              <div className="my-4">
                <span className="text-4xl font-black">{p.price}</span>
                <span className="text-gray-400 text-sm">/month</span>
              </div>
              
              <p className="text-sm font-semibold text-blue-600 mb-4">{p.requests}</p>

              <ul className="space-y-3 mb-8">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center text-sm text-gray-600 gap-2">
                    <span className="text-green-500">✔</span> {f}
                  </li>
                ))}
              </ul>

              <button 
                disabled={isCurrent}
                onClick={() => handleUpgrade(p.name)}
                className={`
                  w-full py-3 rounded-xl font-bold transition-colors
                  ${isCurrent 
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                    : p.name === 'Pro' 
                      ? 'bg-blue-600 text-white hover:bg-blue-700' 
                      : 'bg-gray-900 text-white hover:bg-gray-800'}
                `}
              >
                {isCurrent ? 'Current Plan' : p.name === 'Free' ? 'Get Started' : 'Upgrade Now'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}