import { useEffect, useState } from "react";
import { usePendingUsers, useApproveUser } from "../api/hooks";
import { api } from "../api/api";

export default function AdminUsers() {
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [reasons, setReasons] = useState<{ [key: string]: string }>({});
  const [status, setStatus] = useState("");
  const [plan, setPlan] = useState("");

  const approve = useApproveUser();

  //  Debounce search
  useEffect(() => {
    const delay = setTimeout(() => {
      setSearch(searchInput);
    }, 500);
    return () => clearTimeout(delay);
  }, [searchInput]);

  const { data, refetch, isLoading } = usePendingUsers({
    search,
    status,
    plan,
  });

  const users = data?.data || [];
  const count = data?.count || 0;

  const handleReject = async (id: string) => {
    await api.patch(`/admin/users/${id}/reject`, {
      reason: reasons[id] || "No reason provided",
    });
    refetch();
  };

  const clearFilters = () => {
    setSearch("");
    setSearchInput("");
    setStatus("ACTIVE");
    setPlan("");
  };

  //  Highlight text
  const highlight = (text: string, keyword: string) => {
    if (!keyword) return text;
    const parts = text.split(new RegExp(`(${keyword})`, "gi"));
    return parts.map((part, i) =>
      part.toLowerCase() === keyword.toLowerCase() ? (
        <span key={i} className="bg-yellow-200">{part}</span>
      ) : (
        part
      )
    );
  };
// console.log(data)
  return (
    
    <div className="p-6 bg-gray-100 min-h-screen">

      <div className="bg-white p-6 rounded-2xl shadow-md">

    <div className="flex gap-3 mb-6 flex-wrap">

  {["ALL", "PENDING", "ACTIVE",  "SUSPENDED"].map((tab) => (
    <button
      key={tab}
      onClick={() => setStatus(tab === "ALL" ? "" : tab)}
      className={`px-4 py-2 rounded-full text-sm font-medium transition-all
        ${
          (status === "" && tab === "ALL") || status === tab
            ? "bg-blue-600 text-white shadow-md"
            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
        }
      `}
    >
      {tab}
    </button>
  ))}

</div>
        {/*  Filters */}
        <div className="flex flex-wrap gap-3 mb-6 items-center bg-gray-50 p-4 rounded-xl border">

  {/* 🔍 Search */}
  <div className="relative">
    <input
      placeholder="Search email, business..."
      value={searchInput}
      onChange={(e) => setSearchInput(e.target.value)}
      className="pl-10 pr-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
    <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
  </div>

  {/* Plan */}
  <select
    value={plan}
    onChange={(e) => setPlan(e.target.value)}
    className="px-3 py-2 border rounded-lg"
  >
    
    <option value="FREE">Free</option>
    <option value="PRO">Premium</option>
    <option value="PRO">Pro</option>
    <option value="PRO">Unlimited</option>

  </select>

  {/* Clear */}
  <button
    onClick={clearFilters}
    className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
  >
    Clear
  </button>

</div>

        {/*  Smart Message */}
        <div className="mb-4 text-sm text-gray-600 flex justify-between items-center">

 <div >
          {isLoading ? (
            <p>⏳ Loading users...</p>
          ) : users.length > 0 ? (
            <p>
        Showing <b>{count}</b> users
        {status && <> • Status: <b>{status}</b></>}
      </p>
          ) : (
           <p className="text-red-500">
        ❌ No users found {search && <>for "<b>{search}</b>"</>}
      </p>
          )}
        </div>
        </div>
       

        {/*  Loading Skeleton */}
        {isLoading && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-40 bg-gray-200 animate-pulse rounded-xl" />
            ))}
          </div>
        )}

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {users.map((user: any) => (
            <div key={user.id} className="bg-white p-4 rounded-xl shadow-md border">

              <h3 className="font-semibold text-lg">
                {highlight(user.bussinessName, search)}
              </h3>

              <p className="text-sm text-gray-500">
                {highlight(user.email, search)}
              </p>

              <div className="mt-2 text-sm space-y-1">
                <p><b>Phone:</b> {user.phone}</p>
                <p><b>Plan:</b> {user.plan}</p>

                {/*  Status Badge */}
                <span className={`px-2 py-1 text-xs rounded 
                  ${user.status === "PENDING" ? "bg-yellow-100 text-yellow-700" :
                    user.status === "ACTIVE" ? "bg-green-100 text-green-700" :
                    "bg-red-100 text-red-700"}
                `}>
                  {user.status}
                </span>

                <p><b>GST:</b> {user.gstNumber || "N/A"}</p>
              </div>

              <div className="mt-3 text-xs text-gray-400">
                {new Date(user.createdAt).toLocaleDateString()}
              </div>

              {/*  Reason */}
              <textarea
                placeholder="Reject reason..."
                className="w-full border p-1 rounded mt-2 text-sm"
                onChange={(e) =>
                  setReasons({ ...reasons, [user.id]: e.target.value })
                }
              />

              {/*  Actions */}
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() =>
                    approve.mutate(user.id, {
                      onSuccess: () => refetch(),
                    })
                  }
                  className="flex-1 bg-green-500 text-white py-1 rounded hover:bg-green-600"
                >
                  Approve
                </button>

                <button
                  onClick={() => handleReject(user.id)}
                  className="flex-1 bg-red-500 text-white py-1 rounded hover:bg-red-600"
                >
                  Reject
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}