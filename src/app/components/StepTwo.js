"use client";
import React from "react";

export default function StepTwo({ onNext, onBack }) {
  return (
    <div className="flex flex-col gap-4 w-full">
      <h2 className="text-2xl font-bold text-blue-900">Select Plan</h2>
      <p className="text-gray-500">Choose your subscription plan.</p>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 border rounded-md hover:border-blue-600 cursor-pointer">
          <h3 className="font-semibold text-blue-900">Basic</h3>
          <p className="text-gray-500">$9/month</p>
        </div>
        <div className="p-4 border rounded-md hover:border-blue-600 cursor-pointer">
          <h3 className="font-semibold text-blue-900">Pro</h3>
          <p className="text-gray-500">$19/month</p>
        </div>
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
