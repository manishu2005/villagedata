// SecretModal.tsx
export default function SecretModal({ secret, onClose }: any) {
  return (
    <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
      <div className="flex justify-between items-start">
        <div className="space-y-2">
          <p className="text-amber-800 font-bold flex items-center gap-2">
            ⚠️ WARNING: Store your Secret securely!
          </p>
          <p className="text-sm text-amber-700">
            For security reasons, we cannot show this secret again. If you lose it, you will need to regenerate it.
          </p>
          <div className="bg-white border border-amber-300 p-3 rounded font-mono text-lg break-all select-all">
            {secret}
          </div>
        </div>
        <button onClick={onClose} className="text-amber-500 hover:text-amber-700 font-bold">Close</button>
      </div>
    </div>
  );
}