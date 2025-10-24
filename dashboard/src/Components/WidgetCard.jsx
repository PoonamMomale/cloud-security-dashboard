import React from "react";
import { PieChart, Pie, Cell, Tooltip } from "recharts";

export default function WidgetCard({ widget, categoryId, onRemove }) {
  const COLORS = {
    connected: "#2563eb", // Blue
    notConnected: "#b7c8eab0", // Light Gray
    failed: "#ef4444", // Red
    warning: "#facc15", // Yellow
    notAvailable: "#9ca3af", // Gray
    passed: "#22c55e", // Green
    // Registry scan colors
    critical: "#7f1d1d", // Dark Red
    high: "#dc2626", // Red
    warningBar: "#facc15", // Yellow
    medium: "#f97316", // Orange
    low: "#9ca3af", // Gray
  };

  const renderLegendItem = (color, label, value) => (
    <div className="flex items-center text-sm mb-1 mr-4">
      <span
        className="w-3 h-3 rounded-full mr-2"
        style={{ backgroundColor: color }}
      ></span>
      <span className="text-gray-700">
        {label} <span className="text-gray-500">({value})</span>
      </span>
    </div>
  );

  // 🟦 CLOUD ACCOUNT (CSPM) CHARTS
  const renderCSPMWidget = () => {
    // Cloud Accounts
    if (widget.title === "Cloud Accounts") {
      const total = widget.data.connected + widget.data.notConnected;
      const data = [
        {
          name: "Connected",
          value: widget.data.connected,
          color: COLORS.connected,
        },
        {
          name: "Not Connected",
          value: widget.data.notConnected,
          color: COLORS.notConnected,
        },
      ];

      return (
        <div className="flex justify-between items-center px-2 relative w-full">
          {/* Donut */}
          <div className="relative">
            <PieChart width={140} height={140}>
              <Pie
                data={data}
                dataKey="value"
                startAngle={270}
                endAngle={-90} // Ensures a clean half donut
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={60}
                cornerRadius={1}
                stroke="none"
              >
                {/* {data.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))} */}
                <Cell fill={COLORS.connected} /> {/* Left side */}
                <Cell fill={COLORS.notConnected} />
              </Pie>
              <Tooltip />
            </PieChart>

            {/* Total inside */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-xl font-semibold text-gray-800">
                {total}
              </span>
              <span className="text-xs text-gray-500 mt-[-2px]">Total</span>
            </div>
          </div>

          {/* Legend */}
          <div className="flex flex-col text-sm ml-4">
            {renderLegendItem(
              COLORS.connected,
              "Connected",
              widget.data.connected
            )}
            {renderLegendItem(
              COLORS.notConnected,
              "Not Connected",
              widget.data.notConnected
            )}
          </div>
        </div>
      );
    }

    // Cloud Account Risk Assessment
    if (widget.title === "Cloud Account Risk Assessment") {
      const total =
        widget.data.failed +
        widget.data.warning +
        widget.data.notAvailable +
        widget.data.passed;

      const data = [
        { name: "Failed", value: widget.data.failed, color: COLORS.failed },
        { name: "Warning", value: widget.data.warning, color: COLORS.warning },
        {
          name: "Not Available",
          value: widget.data.notAvailable,
          color: COLORS.notAvailable,
        },
        { name: "Passed", value: widget.data.passed, color: COLORS.passed },
      ];

      return (
        <div className="flex justify-between items-center px-2 relative w-full">
          <div className="relative">
            <PieChart width={150} height={150}>
              <Pie
                data={data}
                dataKey="value"
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={60}
                paddingAngle={1}
              >
                {data.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-xl font-semibold text-gray-800">
                {total}
              </span>
              <span className="text-xs text-gray-500 mt-[-2px]">Total</span>
            </div>
          </div>

          <div className="flex flex-col text-sm ml-4">
            {renderLegendItem(COLORS.failed, "Failed", widget.data.failed)}
            {renderLegendItem(COLORS.warning, "Warning", widget.data.warning)}
            {renderLegendItem(
              COLORS.notAvailable,
              "Not Available",
              widget.data.notAvailable
            )}
            {renderLegendItem(COLORS.passed, "Passed", widget.data.passed)}
          </div>
        </div>
      );
    }
  };

  // 🟥 REGISTRY SCAN BAR CHARTS
  const renderRegistryWidget = () => {
    // Image Risk Assessment
    if (widget.title === "Image Risk Assessment") {
      const total = widget.data.critical + widget.data.high;
      return (
        <div>
          <div className="flex items-baseline space-x-2 mb-2">
            <span className="text-xl font-semibold text-gray-800">{1470}</span>
            <span className="text-sm text-gray-500">Total Vulnerabilities</span>
          </div>

          {/* Bar */}
          <div className="flex w-full h-4 rounded-full overflow-hidden mb-3">
            <div
              className="h-4"
              style={{
                backgroundColor: COLORS.critical,
                width: `${(widget.data.critical / total) * 100}%`,
              }}
            ></div>
            <div
              className="h-4"
              style={{
                backgroundColor: COLORS.high,
                width: `${(widget.data.high / total) * 100}%`,
              }}
            ></div>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap text-sm">
            {renderLegendItem(
              COLORS.critical,
              "Critical",
              widget.data.critical
            )}
            {renderLegendItem(COLORS.high, "High", widget.data.high)}
          </div>
        </div>
      );
    }

    // Image Security Issues
    if (widget.title === "Image Security Issues") {
      const total = widget.data.critical + widget.data.high;
      return (
        <div>
          <div className="flex items-baseline space-x-2 mb-2">
            <span className="text-xl font-semibold text-gray-800">{2}</span>
            <span className="text-sm text-gray-500">Total Images</span>
          </div>

          {/* Bar */}
          <div className="flex w-full h-4 rounded-full overflow-hidden mb-3">
            <div
              className="h-4"
              style={{
                backgroundColor: COLORS.critical,
                width: `${(widget.data.critical / total) * 100}%`,
              }}
            ></div>
            <div
              className="h-4"
              style={{
                backgroundColor: COLORS.high,
                width: `${(widget.data.high / total) * 100}%`,
              }}
            ></div>
            <div
              className="h-4 flex-1"
              style={{
                backgroundColor: COLORS.low,
              }}
            ></div>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap text-sm">
            {renderLegendItem(
              COLORS.critical,
              "Critical",
              widget.data.critical
            )}
            {renderLegendItem(COLORS.high, "High", widget.data.high)}
          </div>
        </div>
      );
    }
  };

  const renderWidget = () => {
    if (
      widget.title === "Cloud Accounts" ||
      widget.title === "Cloud Account Risk Assessment"
    ) {
      return renderCSPMWidget();
    }
    if (
      widget.title === "Image Risk Assessment" ||
      widget.title === "Image Security Issues"
    ) {
      return renderRegistryWidget();
    }

    // Default Empty
    return (
      <div className="text-gray-500 flex flex-col items-center justify-center h-full">
        <svg
          className="w-10 h-10 mb-2"
          fill="none"
          stroke="gray"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 3v18h18M3 9l9 6 9-6"
          />
        </svg>
        No Graph data available!
      </div>
    );
  };

  return (
    <div className="bg-white rounded-2xl shadow p-4 relative">
      <button
        onClick={() => onRemove(categoryId, widget.id)}
        className="absolute top-2 right-2 text-gray-400 hover:text-red-500"
      >
        ✕
      </button>
      <h4 className="font-medium mb-2">{widget.title}</h4>
      {renderWidget()}
    </div>
  );
}
