"use client";

import { useState, Suspense } from "react";
import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { useSearchParams } from "next/navigation";
import { Search, Loader2, Clock, CheckCircle, AlertTriangle } from "lucide-react";

function StatusCheckerInner() {
  const searchParams = useSearchParams();
  const defaultId = searchParams.get('id');
  
  const [repairId, setRepairId] = useState(defaultId || "");
  const [searchId, setSearchId] = useState<string | null>(defaultId);

  const repair = useQuery(api.repair_requests.getStatus, searchId ? { repairId: searchId } : "skip");

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending": return <Clock className="w-5 h-5 text-yellow-500" />;
      case "in-progress": return <span className="inline-flex animate-spin"><Loader2 className="w-5 h-5 text-blue-500" /></span>;
      case "completed": return <CheckCircle className="w-5 h-5 text-green-500" />;
      default: return <AlertTriangle className="w-5 h-5 text-gray-500" />;
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="relative">
        <input 
          type="text" 
          value={repairId}
          onChange={(e) => setRepairId(e.target.value)}
          placeholder="Enter Repair ID (e.g., RF-ABCD12)"
          className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-100 focus:border-primary outline-none transition-all shadow-sm"
        />
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        <button 
          onClick={() => setSearchId(repairId.trim())}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary text-white py-2 px-4 rounded-lg font-semibold hover:bg-primary-hover transition-colors"
        >
          Track
        </button>
      </div>

      {searchId && (
        <div className="mt-8 animate-fade-in">
          {repair === undefined ? (
            <div className="flex justify-center p-8">
              <span className="inline-flex animate-spin"><Loader2 className="w-8 h-8 text-primary" /></span>
            </div>
          ) : repair === null ? (
            <div className="bg-red-50 p-6 rounded-xl border border-red-100 text-center">
              <p className="text-red-600 font-medium">Repair ID not found. Please check and try again.</p>
            </div>
          ) : (
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h4 className="font-bold text-lg">Repair Details</h4>
                <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${
                  repair.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {getStatusIcon(repair.status)}
                  {repair.status}
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-500">Customer</span>
                  <span className="font-semibold">{repair.customerName}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-500">Device</span>
                  <span className="font-semibold capitalize">{repair.deviceType}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-500">Location</span>
                  <span className="font-semibold">{repair.town}, {repair.county}</span>
                </div>
                <div className="mt-4">
                  <span className="text-gray-500 block mb-1">Issue Reported</span>
                  <p className="text-sm bg-gray-50 p-3 rounded-lg">{repair.issueDescription}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function StatusChecker() {
  return (
    <Suspense fallback={<div className="flex justify-center p-8"><span className="inline-flex animate-spin"><Loader2 className="w-8 h-8 text-primary" /></span></div>}>
      <StatusCheckerInner />
    </Suspense>
  );
}
