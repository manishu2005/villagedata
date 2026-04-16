import { useUsers, useApproveUser, useSuspendUser } from "../api/hooks";

export default function Users() {
  const { data = [], isLoading } = useUsers();
  const approve = useApproveUser();
  console.log("approve",approve);
  const suspend = useSuspendUser();
console.log("suspend", suspend)
  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="bg-white p-6 rounded-2xl shadow-md">

        <h2 className="text-xl font-semibold mb-4">Users</h2>
<input
  type="text"
  placeholder="Search by email..."
  className="border p-2 mb-4 w-full"
/>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-gray-600">
              <th>Email</th>
              <th>Business</th>
              <th>Plan</th>
              <th>Status</th>
              <th>Requests</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {data.map((user: any) => (
              <tr key={user.id} className="border-b">

                <td>{user.email}</td>
                <td>{user.businessName}</td>
                <td>{user.plan}</td>

                <td>
                  <span className={`px-2 py-1 rounded text-xs ${
                    user.status === "ACTIVE"
                      ? "bg-green-100 text-green-600"
                      : user.status === "PENDING"
                      ? "bg-yellow-100 text-yellow-600"
                      : "bg-red-100 text-red-600"
                  }`}>
                    {user.status}
                  </span>
                </td>

                <td>{user.requestCount}</td>

                <td className="flex gap-2">
                  <button
                    onClick={() => approve.mutate(user.id)}
                    className="px-2 py-1 bg-green-500 text-white rounded"
                  >
                    Approve
                  </button>

                  <button
                    onClick={() => suspend.mutate(user.id)}
                    className="px-2 py-1 bg-red-500 text-white rounded"
                  >
                    Suspend
                  </button>
                </td>

              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}