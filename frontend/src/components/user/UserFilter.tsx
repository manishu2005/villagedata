export default function UserFilters({ setFilters }: any) {
  return (
    <div className="flex gap-2 mb-4">

      <input
        placeholder="Search email/business/apiKey"
        onChange={(e) => setFilters((f: any) => ({ ...f, search: e.target.value }))}
        className="border p-2"
      />

      <select onChange={(e) => setFilters((f: any) => ({ ...f, status: e.target.value }))}>
        <option value="">All Status</option>
        <option value="PENDING">Pending</option>
        <option value="ACTIVE">Active</option>
        <option value="SUSPENDED">Suspended</option>
      </select>

      <select onChange={(e) => setFilters((f: any) => ({ ...f, plan: e.target.value }))}>
        <option value="">All Plans</option>
        <option value="FREE">Free</option>
        <option value="PREMIUM">Premium</option>
        <option value="PRO">Pro</option>
      </select>

    </div>
  );
}