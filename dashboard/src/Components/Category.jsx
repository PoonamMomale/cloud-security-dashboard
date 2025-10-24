import React from "react";
import WidgetCard from "./WidgetCard";

export default function Category({ category, onAddWidgetClick, onRemoveWidget }) {
  return (
    <div className="mb-8">
      <h3 className="text-lg font-semibold mb-3">{category.name}</h3>
      <div className="grid grid-cols-3 gap-4">
        {category.widgets.map(widget => (
          <WidgetCard
            key={widget.id}
            widget={widget}
            categoryId={category.id}
            onRemove={onRemoveWidget}
          />
        ))}

        <div
          onClick={onAddWidgetClick}
          className="flex items-center justify-center bg-white h-[220px] rounded-2xl shadow border-2 border-dashed border-gray-300 cursor-pointer hover:bg-gray-50 transition"
        >
          <span className="text-gray-500 text-sm font-medium">+ Add Widget</span>
        </div>
      </div>
    </div>
  );
}
