import { useEffect, useState } from "react";

function App() {
  const [members, setMembers] = useState([]);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchMembers = async () => {
    setLoading(true);
    try {
      const response = await fetch("http://localhost:8080/api/members");
      if (!response.ok) {
        throw new Error("Failed to fetch members from backend");
      }
      const data = await response.json();
      setMembers(data || []);
    } catch (err) {
      console.error(err);
      setError("Unable to load members from backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const addMember = async (e) => {
    e.preventDefault();

    const normalizedName = name.trim();
    if (normalizedName === "") {
      setError("Member name is required");
      return;
    }

    if (members.some((member) => member.name.toLowerCase() === normalizedName.toLowerCase())) {
      setError("Member already exists");
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/api/members", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: normalizedName }),
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => null);
        const message = errorBody?.message || "Failed to save member";
        throw new Error(message);
      }

      const newMember = await response.json();
      setMembers((prev) => [...prev, newMember]);
      setName("");
      setError("");
    } catch (err) {
      console.error(err);
      setError(err.message || "Unable to save member.");
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f8fa] flex justify-center items-center p-4">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-light text-[#1a1a1a] tracking-tight">
            Members
          </h1>
          <p className="text-sm text-[#6b7280] mt-1 font-light">
            Manage your organization's members
          </p>
        </div>

        {/* Add Member Card */}
        <div className="bg-white rounded-xl border border-[#eaeef2] shadow-sm overflow-hidden">
          <div className="px-6 pt-6 pb-4 border-b border-[#eaeef2]">
            <h2 className="text-sm font-medium text-[#1a1a1a]">Add new member</h2>
          </div>

          <form onSubmit={addMember} className="px-6 py-5">
            <div className="flex gap-3">
              <div className="flex-1 min-w-0">
                <input
                  id="memberName"
                  type="text"
                  value={name}
                  placeholder="Enter name..."
                  onChange={(e) => {
                    setName(e.target.value);
                    if (e.target.value.trim() !== "") {
                      setError("");
                    }
                  }}
                  className={`w-full rounded-lg border ${
                    error ? "border-[#e53e3e]" : "border-[#eaeef2]"
                  } bg-white px-4 py-2.5 text-sm text-[#1a1a1a] placeholder:text-[#9ca3af] outline-none transition-all duration-200 focus:border-[#1a1a1a] focus:ring-1 focus:ring-[#1a1a1a]/10`}
                />
                {error && (
                  <p className="mt-1.5 text-xs text-[#e53e3e] font-medium">
                    {error}
                  </p>
                )}
              </div>
              <button
                type="submit"
                className="flex-shrink-0 rounded-lg bg-[#1a1a1a] px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[#333333] active:scale-[0.98]"
              >
                Add
              </button>
            </div>
          </form>
        </div>

        {/* Member List Card */}
        <div className="mt-5 bg-white rounded-xl border border-[#eaeef2] shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-[#eaeef2] flex items-center justify-between">
            <h3 className="text-sm font-medium text-[#1a1a1a]">All members</h3>
            <span className="text-xs text-[#9ca3af] font-medium bg-[#f6f8fa] px-2.5 py-1 rounded-full">
              {members.length}
            </span>
          </div>

          <div className="px-3 py-2">
            {loading ? (
              <div className="flex items-center justify-center py-10">
                <div className="w-5 h-5 border-2 border-[#eaeef2] border-t-[#1a1a1a] rounded-full animate-spin" />
              </div>
            ) : members.length === 0 ? (
              <div className="text-center py-10">
                <p className="text-sm text-[#9ca3af] font-light">No members yet</p>
                <p className="text-xs text-[#b0b8c1] font-light mt-1">
                  Add your first member above
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-[#f1f3f5]">
                {members.map((member) => (
                  <li
                    key={member.id}
                    className="flex items-center justify-between px-3 py-3 rounded-lg transition-all duration-150 hover:bg-[#f9fafb]"
                  >
                    <span className="text-sm text-[#1a1a1a] font-medium">
                      {member.name}
                    </span>
                    <span className="text-xs text-[#9ca3af] font-mono bg-[#f1f3f5] px-2.5 py-1 rounded-full">
                      #{member.id}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;