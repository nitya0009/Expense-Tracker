import React, { useState, useEffect } from "react";
import { X, DollarSign } from "lucide-react";

const categories = [
  "Food",
  "Transportation",
  "Entertainment",
  "Shopping",
  "Bills",
  "Healthcare",
  "Other",
];

function Model({ isOpen, onClose, onSubmit, initialData }) {
  const empty = {
    description: "",
    amount: "",
    category: "Food",
    date: new Date().toISOString().split("T")[0],
    notes: "",
  };

  const [formData, setFormData] = useState(initialData || empty);

  useEffect(() => {
    setFormData(initialData || empty);
  }, [initialData]);

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (!formData.description || !formData.amount) {
      alert("Please fill required fields");
      return;
    }

    onSubmit({
      ...formData,
      amount: parseFloat(formData.amount),
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-lg z-50 flex items-center justify-center p-4">
     <div className="bg-white rounded-3xl w-full max-w-md p-5 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              {initialData ? "Edit Expense" : "Add Expense"}
            </h2>

            <p className="text-sm text-gray-500">
              Track your spending
            </p>
          </div>

          <button
            type="submit"
            className="p-2 hover:bg-gray-100 rounded-full transition"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          {/* Description */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">
              What did you buy?
            </label>

            <input
              type="text"
              value={formData.description}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  description: e.target.value,
                })
              }
              placeholder="Enter description"
              className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Amount & Date */}
         <div className="grid grid-cols-4 gap-1">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Amount
              </label>

              <div className="relative">
                <DollarSign className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />

                <input
                  type="number"
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      amount: e.target.value,
                    })
                  }
                  placeholder="0.00"
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Date
              </label>

              <input
                type="date"
                value={formData.date}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    date: e.target.value,
                  })
                }
                className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Category
            </label>

            <div className="grid grid-cols-4 gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() =>
                    setFormData({
                      ...formData,
                      category: cat,
                    })
                  }
                  className={`p-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    formData.category === cat
                      ? "bg-indigo-600 text-white scale-105 shadow-lg"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Notes (Optional)
            </label>
            <div className="relative"></div>

            <textarea
              rows={3}
              value={formData.notes}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  notes: e.target.value,
                })
              }

              placeholder="Add notes..."
              className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500 resize-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 mt-4">
           <button
  type="button"
  onClick={handleSubmit}
  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold transition"onClick={handleSubmit}
>
              {initialData ? "Save Changes" : "Add Expense"}
            </button>

            <button
  type="button"
  onClick={onClose}
              className="px-4 py-3 rounded-xl border border-gray-300 font-semibold hover:bg-gray-100 transition"onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Model;