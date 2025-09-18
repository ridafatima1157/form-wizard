"use client";
import React from "react";

export default function StepOne({ formData, setFormData, onNext }) {
  return (
    <div className="flex flex-col gap-4 w-full">
      <h2 className="text-2xl font-bold text-blue-900">Personal info</h2>
      <p className="text-gray-500">
        Please provide your name, email address, and phone number.
      </p>

      <div>
        <label className="block text-sm text-blue-900 mb-1">Name</label>
        <input
          type="text"
          placeholder="e.g. Stephen King"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm text-blue-900 mb-1">Email Address</label>
        <input
          type="email"
          placeholder="e.g. stephenking@lorem.com"
          value={formData.email}
          onChange={(e) =>
            setFormData({ ...formData, email: e.target.value })
          }
          className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm text-blue-900 mb-1">Phone Number</label>
        <input
          type="tel"
          placeholder="e.g. +1 234 567 890"
          value={formData.phone}
          onChange={(e) =>
            setFormData({ ...formData, phone: e.target.value })
          }
          className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <button
        onClick={onNext}
        className="bg-blue-900 text-white px-6 py-2 rounded-md self-end"
      >
        Next Step
      </button>
    </div>
  );
}
