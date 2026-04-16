export default function AlertBanner({ message }: { message: string }) {
  if (!message) return null;

  const isCritical = message.includes("exceeded") || message.includes("95%");

  return (
    <div className={`
      p-4 rounded-xl mb-6 flex items-center gap-3 animate-pulse
      ${isCritical ? 'bg-red-100 text-red-700 border border-red-200' : 'bg-amber-100 text-amber-700 border border-amber-200'}
    `}>
      <span className="text-xl">{isCritical ? '🚫' : '⚠️'}</span>
      <div className="flex-1">
        <p className="font-bold text-sm">{isCritical ? 'Critical Usage Alert' : 'Usage Warning'}</p>
        <p className="text-xs opacity-90">{message}</p>
      </div>
      <button className="text-xs underline font-bold">Upgrade Plan</button>
    </div>
  );
}