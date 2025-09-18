"use client";
import React from "react";

export default function StepThree({ onNext, onBack }) {
  return (
    <div className="flex flex-col gap-4 w-full">
      <h2 className="text-2xl font-bold text-blue-900">Add-ons</h2>
      <p className="text-gray-500">Select additional services.</p>

      <div className="flex flex-col gap-2">
        <label className="flex items-center gap-2 border p-2 rounded-md">
          <input type="checkbox" /> Extra Storage
        </label>
        <label className="flex items-center gap-2 border p-2 rounded-md">
          <input type="checkbox" /> Priority Support
        </label>
      </div>

      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="text-blue-900 font-semibold hover:underline"
        >
          Go Back
        </button>
        <button
          onClick={onNext}
          className="bg-blue-900 text-white px-6 py-2 rounded-md"
        >
          Next Step
        </button>
      </div>
    </div>
  );
}
