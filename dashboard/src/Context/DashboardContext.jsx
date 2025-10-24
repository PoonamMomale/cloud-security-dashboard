import React, { createContext, useState, useEffect } from "react";
import initialData from "../JSON/dashboardData.json";

// eslint-disable-next-line react-refresh/only-export-components
export const DashboardContext = createContext();

export function DashboardProvider({ children }) {
  // ✅ Ensure localStorage is initialized on first load
  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem("dashboardData");
    if (saved) {
      return JSON.parse(saved);
    } else {
      localStorage.setItem("dashboardData", JSON.stringify(initialData.categories));
      return initialData.categories;
    }
  });

  const [showModal, setShowModal] = useState(false);

  // ✅ Persist updates in localStorage automatically
  useEffect(() => {
    localStorage.setItem("dashboardData", JSON.stringify(categories));
  }, [categories]);

  // ✅ Add widget dynamically from original JSON
  const addWidget = (categoryId, widgetToAdd) => {
    setCategories(prev =>
      prev.map(cat =>
        cat.id === categoryId
          ? {
              ...cat,
              widgets: cat.widgets.some(w => w.title === widgetToAdd.title)
                ? cat.widgets // Prevent duplicates
                : [
                    ...cat.widgets,
                    {
                      ...widgetToAdd,
                      id: Date.now(), // Unique ID
                    },
                  ],
            }
          : cat
      )
    );
  };

  // ✅ Remove widget properly by ID
  const removeWidget = (categoryId, widgetId) => {
    setCategories(prev =>
      prev.map(cat =>
        cat.id === categoryId
          ? {
              ...cat,
              widgets: cat.widgets.filter(w => w.id !== widgetId),
            }
          : cat
      )
    );
  };

  // ✅ Reset dashboard (optional helper)
  const resetDashboard = () => {
    setCategories(initialData.categories);
    localStorage.setItem("dashboardData", JSON.stringify(initialData.categories));
  };

  return (
    <DashboardContext.Provider
      value={{
        categories,
        addWidget,
        removeWidget,
        showModal,
        setShowModal,
        resetDashboard,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}
