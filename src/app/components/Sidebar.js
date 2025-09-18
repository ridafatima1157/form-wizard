"use client";
import React from "react";

export default function Sidebar({ currentStep }) {
  const steps = [
    { id: 1, label: "YOUR INFO" },
    { id: 2, label: "SELECT PLAN" },
    { id: 3, label: "ADD-ONS" },
    { id: 4, label: "SUMMARY" },
  ];

  return (
    <div className="bg-blue-600 text-white p-6 rounded-l-2xl flex flex-col gap-6 min-h-[500px] w-60 relative overflow-hidden">
      {/* Background design */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-r from-purple-600 to-pink-400 rounded-tl-[100%]" />
      
      {steps.map((step) => (
        <div key={step.id} className="flex items-center gap-4 relative z-10">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center border ${
              currentStep === step.id
                ? "bg-white text-blue-600 font-bold"
                : "border-white text-white"
            }`}
          >
            {step.id}
          </div>
          <span className="uppercase text-sm tracking-wide">
            {step.label}
          </span>
        </div>
      ))}
    </div>
  );
}
