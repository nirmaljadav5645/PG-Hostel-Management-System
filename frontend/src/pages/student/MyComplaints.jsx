import { useEffect, useState } from "react";
import axiosClient from "../../api/axiosClient";
import DashboardLayout from "../../components/common/DashboardLayout";
import StatusBadge from "../../components/common/StatusBadge";

const MyComplaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [form, setForm] = useState({ category: "WIFI", title: "", description: "" });

  const fetchComplaints = async () => {
    const { data } = await axiosClient.get("/complaints/my");
    setComplaints(data);
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axiosClient.post("/complaints", form);
    setForm({ category: "WIFI", title: "", description: "" });
    fetchComplaints();
  };

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Raise & Track Complaints</h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl border p-5 mb-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="border rounded-lg px-3 py-2 text-sm"
          >
            <option value="WIFI">Wi-Fi</option>
            <option value="PLUMBING">Plumbing</option>
            <option value="ELECTRICAL">Electrical</option>
            <option value="FOOD_MESS">Food / Mess</option>
            <option value="CLEANING">Cleaning</option>
            <option value="OTHER">Other</option>
          </select>

          <input
            type="text"
            required
            placeholder="Issue Title (e.g. Wi-Fi down on 2nd floor)"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="sm:col-span-2 border rounded-lg px-3 py-2 text-sm"
          />
        </div>

        <textarea
          rows="3"
          required
          placeholder="Describe the issue..."
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full border rounded-lg px-3 py-2 text-sm"
        />

        <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg">
          Submit Complaint
        </button>
      </form>

      <div className="space-y-3">
        {complaints.map((c) => (
          <div key={c.id} className="bg-white rounded-xl border p-4 space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-indigo-600">{c.category}</span>
                <h4 className="font-bold text-slate-800">{c.title}</h4>
              </div>
              <StatusBadge status={c.status} />
            </div>
            <p className="text-sm text-slate-600">{c.description}</p>
            {c.adminRemark && (
              <p className="text-xs bg-indigo-50 text-indigo-800 p-2 rounded">
                <strong>Admin Reply:</strong> {c.adminRemark}
              </p>
            )}
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default MyComplaints;
