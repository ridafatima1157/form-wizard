"use client";
import React from "react";

export default function StepFour({ formData, onBack }) {
  return (
    <div className="flex flex-col gap-4 w-full">
      <h2 className="text-2xl font-bold text-blue-900">Summary</h2>
      <p className="text-gray-500">Review your details before confirming.</p>

      <div className="border rounded-md p-4">
        <p><strong>Name:</strong> {formData.name}</p>
        <p><strong>Email:</strong> {formData.email}</p>
        <p><strong>Phone:</strong> {formData.phone}</p>
      </div>

      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="text-blue-900 font-semibold hover:underline"
        >
          Go Back
        </button>
        <button className="bg-green-600 text-white px-6 py-2 rounded-md">
          Confirm
        </button>
      </div>
    </div>
  );
}
