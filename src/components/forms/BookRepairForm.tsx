"use client";

import { useState, useTransition } from "react";
import { submitRepairRequest } from "@/app/actions/repair";
import { Loader2, CheckCircle2 } from "lucide-react";

export default function BookRepairForm({ defaultCounty = "", defaultTown = "" }) {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<{ success?: boolean; repairId?: string; error?: string } | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setResult(null);

    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      const res = await submitRepairRequest(formData);
      setResult(res);
    });
  }

  if (result?.success) {
    return (
      <div className="bg-white p-8 rounded-2xl shadow-xl border border-green-100 text-center animate-fade-in">
        <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-secondary mb-2">Request Submitted!</h3>
        <p className="text-gray-600 mb-6">Your Repair ID is: <span className="font-mono font-bold text-primary">{result.repairId}</span></p>
        <p className="text-sm text-gray-500">Save this ID to track your repair status. Our team will contact you shortly.</p>
        <button 
          onClick={() => setResult(null)}
          className="mt-8 text-primary font-semibold hover:underline"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-2xl border border-gray-100 space-y-4 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-700">Full Name</label>
          <input 
            name="customerName" 
            required 
            placeholder="John Doe"
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-700">Email Address</label>
          <input 
            name="email" 
            type="email" 
            required 
            placeholder="john@example.com"
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-700">Phone Number</label>
          <input 
            name="phone" 
            required 
            placeholder="0712 345 678"
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-700">Device Type</label>
          <select 
            name="deviceType" 
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all appearance-none bg-white"
          >
            <option value="">Select Device</option>
            <option value="laptop">Laptop</option>
            <option value="desktop">Desktop</option>
            <option value="macbook">MacBook</option>
            <option value="printer">Printer / Peripheral</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-gray-700">Description of the Issue</label>
        <textarea 
          name="issueDescription" 
          required 
          placeholder="e.g., Broken screen, not turning on, slow performance..."
          rows={3}
          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
        />
      </div>

      <input type="hidden" name="county" value={defaultCounty} />
      <input type="hidden" name="town" value={defaultTown} />
      
      {/* Honeypot to prevent spam */}
      <div className="hidden" aria-hidden="true">
        <input type="text" name="hp_field" tabIndex={-1} autoComplete="off" />
      </div>

      <button 
        type="submit" 
        disabled={isPending}
        className="btn-primary w-full flex items-center justify-center gap-2"
      >
        {isPending ? (
          <>
            <span className="inline-flex animate-spin"><Loader2 className="w-5 h-5" /></span>
            Submitting...
          </>
        ) : (
          "Submit Repair Request"
        )}
      </button>

      {result?.error && (
        <p className="text-red-500 text-sm font-medium text-center">{result.error}</p>
      )}
    </form>
  );
}
