"use client";
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import StepOne from "./components/StepOne";
import StepTwo from "./components/StepTwo";
import StepThree from "./components/StepThree";
import StepFour from "./components/StepFour";
// import Sidebar from "../components/Sidebar";
// import StepOne from "../components/StepOne";
// import StepTwo from "../components/StepTwo";
// import StepThree from "../components/StepThree";
// import StepFour from "../components/StepFour";

export default function Home() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  return (
    <div className="flex items-center justify-center min-h-screen bg-blue-50">
      <div className="bg-white rounded-2xl shadow-md flex overflow-hidden">
        <Sidebar currentStep={step} />
        <div className="p-8 w-[500px]">
          {step === 1 && (
            <StepOne
              formData={formData}
              setFormData={setFormData}
              onNext={() => setStep(2)}
            />
          )}
          {step === 2 && (
            <StepTwo
              onNext={() => setStep(3)}
              onBack={() => setStep(1)}
            />
          )}
          {step === 3 && (
            <StepThree
              onNext={() => setStep(4)}
              onBack={() => setStep(2)}
            />
          )}
          {step === 4 && (
            <StepFour
              formData={formData}
              onBack={() => setStep(3)}
            />
          )}
        </div>
      </div>
    </div>
  );
}
