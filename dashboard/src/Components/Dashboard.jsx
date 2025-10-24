import React, { useState } from "react";
import data from "../JSON/dashboardData.json";
import Category from "./Category.jsx";
import AddWidgetModal from "./AddWidgetModal.jsx";

export default function Dashboard() {
  const [categories, setCategories] = useState(data.categories);
  const [showModal, setShowModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleAddWidget = (categoryId, widget) => {
    setCategories(prev =>
      prev.map(cat =>
        cat.id === categoryId
          ? { ...cat, widgets: [...cat.widgets, widget] }
          : cat
      )
    );
  };

  const handleRemoveWidget = (categoryId, widgetId) => {
    setCategories(prev =>
      prev.map(cat =>
        cat.id === categoryId
          ? { ...cat, widgets: cat.widgets.filter(w => w.id !== widgetId) }
          : cat
      )
    );
  };

  return (
    <div className="p-6 space-y-0">
      <h2 className="text-2xl font-bold">CNAPP Dashboard</h2>

      {categories.map(category => (
        <Category
          key={category.id}
          category={category}
          onAddWidgetClick={() => {
            setSelectedCategory(category);
            setShowModal(true);
          }}
          onRemoveWidget={handleRemoveWidget}
        />
      ))}

      {showModal && (
        <AddWidgetModal
          // category={selectedCategory}
          onClose={() => setShowModal(false)}
          onAdd={handleAddWidget}
        />
      )}
    </div>
  );
}
