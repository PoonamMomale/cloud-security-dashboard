import React, { useState } from "react";
import data from "../JSON/dashboardData.json";

export default function AddWidgetModal({ onAdd, onClose }) {
  const [activeTab, setActiveTab] = useState("CSPM");
  const [selectedWidgets, setSelectedWidgets] = useState({});

  // Toggle checkbox
  const handleCheckbox = (widget) => {
    setSelectedWidgets((prev) => ({
      ...prev,
      [widget.title]: !prev[widget.title],
    }));
  };

  // ✅ Handle confirm to add widgets dynamically
  const handleConfirm = () => {
    Object.entries(selectedWidgets).forEach(([title, isSelected]) => {
      if (isSelected) {
        const category = data.categories.find((cat) =>
          cat.widgets.some((w) => w.title === title)
        );
        const widget = category.widgets.find((w) => w.title === title);
        onAdd(category.id, widget); // ✅ Add widget from JSON
      }
    });
    onClose(); // ✅ Close sidebar properly
  };

  // Tabs setup
  const tabs = [
    { key: "CSPM", label: "CSPM" },
    { key: "CWPP", label: "CWPP" },
    { key: "Image", label: "Image" },
    { key: "Ticket", label: "Ticket" },
  ];

  // Filter widgets by category type
  const filteredCategories = {
    CSPM: data.categories.filter((c) => c.name.includes("CSPM")),
    CWPP: data.categories.filter((c) => c.name.includes("CWPP")),
    Image: data.categories.filter((c) => c.name.includes("Registry")),
    Ticket: [],
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-end z-50">
      {/* Sidebar Panel */}
      <div className="w-[500px] h-full bg-white shadow-xl transform transition-transform duration-300 translate-x-0">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b bg-[#0b0d45] text-white">
          <h2 className="text-lg font-semibold">Add Widget</h2>
          <button
            onClick={onClose}
            className="text-xl font-semibold hover:opacity-80"
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          <p className="text-gray-700 mb-4">
            Personalise your dashboard by adding the following widget
          </p>

          {/* Tabs */}
          <div className="flex border-b mb-4">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2 font-medium text-sm border-b-2 transition ${
                  activeTab === tab.key
                    ? "border-[#0b0d45] text-[#0b0d45]"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Widgets List */}
          <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
            {filteredCategories[activeTab]?.length > 0 ? (
              filteredCategories[activeTab].map((cat) =>
                cat.widgets.map((widget) => (
                  <label
                    key={widget.id}
                    className="flex items-center justify-between border rounded-md p-3 hover:bg-gray-50 cursor-pointer"
                  >
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={!!selectedWidgets[widget.title]}
                        onChange={() => handleCheckbox(widget)}
                        className="h-4 w-4 text-blue-600"
                      />
                      <span className="text-gray-700 text-sm">
                        {widget.title}
                      </span>
                    </div>
                  </label>
                ))
              )
            ) : (
              <p className="text-gray-500 text-sm">No widgets available</p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 w-full border-t bg-white p-4 flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-md border border-gray-300 text-gray-700 font-medium hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="px-4 py-2 rounded-md bg-[#0b0d45] text-white font-medium hover:bg-[#11136b]"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
