import { useEffect, useState } from "react";
import axiosClient from "../../api/axiosClient";
import DashboardLayout from "../../components/common/DashboardLayout";

const ProfilePage = () => {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    emergencyContact: "",
    collegeOrCompany: "",
    idProofNumber: "",
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    axiosClient.get("/users/me").then((res) => setForm(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaved(false);
    await axiosClient.put("/users/me", {
      fullName: form.fullName,
      phone: form.phone,
      emergencyContact: form.emergencyContact,
      collegeOrCompany: form.collegeOrCompany,
      idProofNumber: form.idProofNumber,
    });
    setSaved(true);
  };

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">My Profile</h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl border p-6 max-w-xl space-y-4">
        {saved && (
          <div className="p-3 bg-emerald-50 text-emerald-700 text-sm rounded-lg">
            Profile updated successfully!
          </div>
        )}

        <div>
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            className="w-full border rounded-lg px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Email (Read-Only)</label>
          <input
            type="email"
            disabled
            value={form.email}
            className="w-full border rounded-lg px-3 py-2 text-sm bg-slate-100 text-slate-500"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Phone</label>
            <input
              type="text"
              required
              value={form.phone || ""}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Emergency Contact</label>
            <input
              type="text"
              value={form.emergencyContact || ""}
              onChange={(e) => setForm({ ...form, emergencyContact: e.target.value })}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">College / Company</label>
            <input
              type="text"
              value={form.collegeOrCompany || ""}
              onChange={(e) => setForm({ ...form, collegeOrCompany: e.target.value })}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">ID Proof Number</label>
            <input
              type="text"
              value={form.idProofNumber || ""}
              onChange={(e) => setForm({ ...form, idProofNumber: e.target.value })}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>
        </div>

        <button className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg">
          Save Profile
        </button>
      </form>
    </DashboardLayout>
  );
};

export default ProfilePage;
