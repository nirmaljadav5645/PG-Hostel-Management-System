import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import axiosClient from "../../api/axiosClient";
import DashboardLayout from "../../components/common/DashboardLayout";

const ManageNotices = () => {
  const [notices, setNotices] = useState([]);
  const [form, setForm] = useState({ title: "", content: "", category: "GENERAL", active: true });

  const fetchNotices = async () => {
    const { data } = await axiosClient.get("/notices");
    setNotices(data);
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    await axiosClient.post("/notices", form);
    setForm({ title: "", content: "", category: "GENERAL", active: true });
    fetchNotices();
  };

  const handleToggleActive = async (notice) => {
    await axiosClient.put(`/notices/${notice.id}`, {
      title: notice.title,
      content: notice.content,
      category: notice.category,
      active: !notice.active,
    });
    fetchNotices();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this notice?")) return;
    await axiosClient.delete(`/notices/${id}`);
    fetchNotices();
  };

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Notice Board Manager</h1>

      <form onSubmit={handleCreate} className="bg-white rounded-xl border p-5 mb-6 space-y-4">
        <h3 className="font-semibold text-slate-700">Post New Announcement</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <input
            type="text"
            required
            placeholder="Notice Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="sm:col-span-2 border rounded-lg px-3 py-2 text-sm"
          />
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="border rounded-lg px-3 py-2 text-sm"
          >
            <option value="GENERAL">General</option>
            <option value="MESS">Mess Menu</option>
            <option value="MAINTENANCE">Maintenance</option>
            <option value="RENT">Rent Reminder</option>
          </select>
        </div>
        <textarea
          rows="3"
          required
          placeholder="Announcement details..."
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          className="w-full border rounded-lg px-3 py-2 text-sm"
        />
        <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg">
          Publish Notice
        </button>
      </form>

      <div className="space-y-3">
        {notices.map((n) => (
          <div key={n.id} className="bg-white rounded-xl border p-4 flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-semibold px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded">
                  {n.category}
                </span>
                <span className={`text-xs ${n.active ? "text-emerald-600" : "text-slate-400"}`}>
                  {n.active ? "● Active" : "○ Hidden"}
                </span>
              </div>
              <h4 className="font-bold text-slate-800">{n.title}</h4>
              <p className="text-sm text-slate-600 mt-1">{n.content}</p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => handleToggleActive(n)}
                className="px-3 py-1 text-xs border rounded-md hover:bg-slate-50"
              >
                {n.active ? "Hide" : "Activate"}
              </button>
              <button onClick={() => handleDelete(n.id)} className="p-1.5 text-rose-600 hover:bg-rose-50 rounded">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default ManageNotices;
