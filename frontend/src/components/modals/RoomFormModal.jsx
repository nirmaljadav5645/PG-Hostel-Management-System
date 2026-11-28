import { useEffect, useState } from "react";
import { X } from "lucide-react";

const INITIAL_STATE = {
  roomNumber: "",
  floor: 1,
  roomType: "DOUBLE",
  totalCapacity: 2,
  monthlyRent: "",
  amenities: "Wi-Fi, Attached Washroom, Wardrobe",
  description: "",
};

const RoomFormModal = ({ isOpen, onClose, onSubmit, initialData }) => {
  const [form, setForm] = useState(INITIAL_STATE);

  useEffect(() => {
    if (initialData) {
      setForm({
        roomNumber: initialData.roomNumber,
        floor: initialData.floor,
        roomType: initialData.roomType,
        totalCapacity: initialData.totalCapacity,
        monthlyRent: initialData.monthlyRent,
        amenities: initialData.amenities || "",
        description: initialData.description || "",
      });
    } else {
      setForm(INITIAL_STATE);
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      floor: Number(form.floor),
      totalCapacity: Number(form.totalCapacity),
      monthlyRent: Number(form.monthlyRent),
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-lg w-full p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold">
            {initialData ? "Edit Room" : "Add New Room"}
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Room Number</label>
              <input
                type="text"
                required
                value={form.roomNumber}
                onChange={(e) => setForm({ ...form, roomNumber: e.target.value })}
                placeholder="e.g. 101"
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Floor</label>
              <input
                type="number"
                min="0"
                required
                value={form.floor}
                onChange={(e) => setForm({ ...form, floor: e.target.value })}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Room Type</label>
              <select
                value={form.roomType}
                onChange={(e) => setForm({ ...form, roomType: e.target.value })}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              >
                <option value="SINGLE">Single</option>
                <option value="DOUBLE">Double</option>
                <option value="TRIPLE">Triple</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Total Beds</label>
              <input
                type="number"
                min="1"
                required
                value={form.totalCapacity}
                onChange={(e) => setForm({ ...form, totalCapacity: e.target.value })}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Rent / Month (₹)</label>
              <input
                type="number"
                min="1"
                required
                value={form.monthlyRent}
                onChange={(e) => setForm({ ...form, monthlyRent: e.target.value })}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Amenities</label>
            <input
              type="text"
              value={form.amenities}
              onChange={(e) => setForm({ ...form, amenities: e.target.value })}
              placeholder="AC, Wi-Fi, Attached Washroom"
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea
              rows="2"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm rounded-lg border hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg"
            >
              {initialData ? "Save Changes" : "Create Room"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RoomFormModal;
