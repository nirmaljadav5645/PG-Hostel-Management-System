import { useEffect, useState } from "react";
import axiosClient from "../../api/axiosClient";
import DashboardLayout from "../../components/common/DashboardLayout";
import StatusBadge from "../../components/common/StatusBadge";

const ManageComplaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [filter, setFilter] = useState("");
  const [edits, setEdits] = useState({});

  const fetchComplaints = async () => {
    const query = filter ? `?status=${filter}` : "";
    const { data } = await axiosClient.get(`/complaints${query}`);
    setComplaints(data);

    const initialEdits = {};
    data.forEach((c) => {
      initialEdits[c.id] = { status: c.status, adminRemark: c.adminRemark || "" };
    });
    setEdits(initialEdits);
  };

  useEffect(() => {
    fetchComplaints();
  }, [filter]);

  const handleUpdate = async (id) => {
    try {
      await axiosClient.put(`/complaints/${id}`, edits[id]);
      alert("Complaint updated!");
      fetchComplaints();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update complaint");
    }
  };

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Complaints & Maintenance</h1>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm bg-white"
        >
          <option value="">All Complaints</option>
          <option value="OPEN">Open</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="RESOLVED">Resolved</option>
        </select>
      </div>

      <div className="space-y-4">
        {complaints.map((c) => (
          <div key={c.id} className="bg-white rounded-xl border p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-semibold text-indigo-600 uppercase">{c.category}</span>
                <h3 className="text-lg font-bold text-slate-800">{c.title}</h3>
                <p className="text-xs text-slate-500">
                  By {c.studentName} (Room {c.roomNumber})
                </p>
              </div>
              <StatusBadge status={c.status} />
            </div>

            <p className="text-sm text-slate-700 bg-slate-50 p-3 rounded-lg">{c.description}</p>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2">
              <select
                value={edits[c.id]?.status || c.status}
                onChange={(e) =>
                  setEdits({ ...edits, [c.id]: { ...edits[c.id], status: e.target.value } })
                }
                className="border rounded-lg px-3 py-2 text-sm"
              >
                <option value="OPEN">OPEN</option>
                <option value="IN_PROGRESS">IN PROGRESS</option>
                <option value="RESOLVED">RESOLVED</option>
              </select>

              <input
                type="text"
                placeholder="Add admin reply / resolution note..."
                value={edits[c.id]?.adminRemark || ""}
                onChange={(e) =>
                  setEdits({ ...edits, [c.id]: { ...edits[c.id], adminRemark: e.target.value } })
                }
                className="sm:col-span-2 border rounded-lg px-3 py-2 text-sm"
              />

              <button
                onClick={() => handleUpdate(c.id)}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg"
              >
                Save Update
              </button>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default ManageComplaints;
