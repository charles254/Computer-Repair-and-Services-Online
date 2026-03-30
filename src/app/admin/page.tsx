'use client';

import { useQuery, useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { useState, useMemo, useCallback } from "react";
import dynamic from "next/dynamic";
import { 
  BarChart3, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Search, 
  Filter, 
  MoreVertical, 
  Smartphone, 
  Laptop, 
  Monitor,
  ArrowRight,
  ShieldAlert,
  ChevronRight,
  LogOut,
  RefreshCcw,
  Printer
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import StaffGuard from "@/components/auth/StaffGuard";
const ReceiptModal = dynamic(() => import("@/components/admin/ReceiptModal"), { ssr: false });
import { Settings, Users } from "lucide-react";
import { logoutStaff } from "@/app/actions/auth";

const STATUS_COLORS: any = {
  "pending": "bg-amber-100 text-amber-700 border-amber-200",
  "received": "bg-blue-100 text-blue-700 border-blue-200",
  "in-progress": "bg-indigo-100 text-indigo-700 border-indigo-200",
  "completed": "bg-emerald-100 text-emerald-700 border-emerald-200",
  "cancelled": "bg-rose-100 text-rose-700 border-rose-200",
};

const DEVICE_ICONS: any = {
  "Laptop": Laptop,
  "MacBook": Smartphone,
  "Desktop": Monitor,
};

export default function AdminDashboard() {
  const repairs = useQuery(api.repair_requests.list);
  const updateStatus = useMutation(api.repair_requests.updateStatus);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedReceipt, setSelectedReceipt] = useState<any>(null);

  const handleLogout = async () => {
    await logoutStaff();
    window.location.reload();
  };

  const filteredRepairs = useMemo(() => (repairs || []).filter(r => {
    const matchesSearch =
      r.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.repairId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === "all" || r.status === filterStatus;
    return matchesSearch && matchesFilter;
  }), [repairs, searchTerm, filterStatus]);

  const stats = useMemo(() => ({
    total: repairs?.length || 0,
    active: repairs?.filter(r => ["pending", "received", "in-progress"].includes(r.status)).length || 0,
    completed: repairs?.filter(r => r.status === "completed").length || 0,
    pending: repairs?.filter(r => r.status === "pending").length || 0,
  }), [repairs]);

  const handleStatusUpdate = useCallback(async (id: any, newStatus: string) => {
    await updateStatus({ id, status: newStatus });
  }, [updateStatus]);

  return (
    <>
      <StaffGuard>
      <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-72 bg-secondary text-white hidden lg:flex flex-col p-8 sticky top-0 h-screen">
        <div className="text-2xl font-black tracking-tighter mb-12 flex items-center gap-2">
           TECH<span className="text-primary italic">HUB</span>
        </div>

        <nav className="flex-1 space-y-2">
           <button className="w-full flex items-center gap-3 p-4 bg-primary text-white rounded-2xl font-black transition-all">
              <BarChart3 className="w-5 h-5" />
              Dashboard
           </button>
           <button className="w-full flex items-center gap-3 p-4 text-gray-400 hover:text-white rounded-2xl font-bold transition-all">
              <Clock className="w-5 h-5" />
              Recent Activity
           </button>
           <button className="w-full flex items-center gap-3 p-4 text-gray-400 hover:text-white rounded-2xl font-bold transition-all">
              <Users className="w-5 h-5" />
              Customers
           </button>
           <button className="w-full flex items-center gap-3 p-4 text-gray-400 hover:text-white rounded-2xl font-bold transition-all">
              <Settings className="w-5 h-5" />
              Settings
           </button>
        </nav>

        <button 
           onClick={handleLogout}
           className="w-full flex items-center gap-3 p-4 text-rose-400 hover:text-rose-300 rounded-2xl font-bold transition-all mt-auto"
        >
           <LogOut className="w-5 h-5" />
           Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
           <div>
              <h1 className="text-4xl font-black text-secondary tracking-tighter">Repair Management</h1>
              <p className="text-gray-400 font-medium">Control Center for TechPoint Hub Network</p>
           </div>
           
           <div className="flex items-center gap-4">
              <div className="relative">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                 <input 
                    type="text" 
                    placeholder="Search Repair ID or Name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-12 pr-6 py-4 bg-white border border-gray-100 rounded-2xl w-full md:w-80 shadow-sm focus:outline-primary font-bold text-sm"
                 />
              </div>
              <button className="p-4 bg-white border border-gray-100 rounded-2xl shadow-sm hover:border-primary transition-colors">
                 <RefreshCcw className="w-5 h-5 text-secondary" />
              </button>
           </div>
        </header>

        {/* Stats Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { label: "Total Repairs", value: stats.total, icon: BarChart3, color: "text-indigo-600", bg: "bg-indigo-50" },
              { label: "Active Tickets", value: stats.active, icon: AlertCircle, color: "text-amber-600", bg: "bg-amber-50" },
              { label: "Completed", value: stats.completed, icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50" },
              { label: "Urgent/Pending", value: stats.pending, icon: ShieldAlert, color: "text-rose-600", bg: "bg-rose-50" },
            ].map((s, i) => (
              <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex flex-col items-center text-center">
                 <div className={`w-14 h-14 rounded-2xl ${s.bg} flex items-center justify-center mb-4`}>
                    <s.icon className={`w-7 h-7 ${s.color}`} />
                 </div>
                 <h3 className="text-3xl font-black text-secondary tracking-tighter">{s.value}</h3>
                 <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">{s.label}</p>
              </div>
            ))}
        </section>

        {/* Repair Table */}
        <section className="bg-white rounded-[3rem] border border-gray-100 shadow-xl overflow-hidden">
           <div className="p-8 border-b border-gray-50 flex items-center justify-between">
              <h2 className="font-black text-secondary text-xl">Service Queue</h2>
              <div className="flex gap-2">
                 {["all", "pending", "in-progress", "completed", "cancelled"].map((s) => (
                   <button 
                      key={s} 
                      onClick={() => setFilterStatus(s)}
                      className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${filterStatus === s ? 'bg-secondary text-white' : 'bg-gray-100 text-gray-400 hover:bg-gray-200'}`}
                   >
                     {s}
                   </button>
                 ))}
              </div>
           </div>

           <div className="overflow-x-auto">
              <table className="w-full text-left">
                 <thead className="bg-gray-50/50 text-gray-400 text-[10px] font-black uppercase tracking-[0.2em]">
                    <tr>
                       <th className="px-8 py-6">Repair Details</th>
                       <th className="px-8 py-6">Customer</th>
                       <th className="px-8 py-6">Location</th>
                       <th className="px-8 py-6">Status</th>
                       <th className="px-8 py-6 text-right">Actions</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-50">
                    <AnimatePresence mode="popLayout">
                      {filteredRepairs.map((repair) => (
                        <motion.tr 
                          key={repair._id} 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="hover:bg-gray-50/50 transition-colors group"
                        >
                           <td className="px-8 py-6">
                              <div className="flex items-center gap-4">
                                 <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                                    <Smartphone className="w-6 h-6 text-gray-400 group-hover:text-primary transition-colors" />
                                 </div>
                                 <div className="flex flex-col">
                                    <span className="font-black text-secondary leading-none mb-1">{repair.deviceType}</span>
                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{repair.repairId}</span>
                                 </div>
                              </div>
                           </td>
                           <td className="px-8 py-6">
                              <div className="flex flex-col">
                                 <span className="font-bold text-secondary">{repair.customerName}</span>
                                 <span className="text-xs text-gray-400">{repair.phone}</span>
                              </div>
                           </td>
                           <td className="px-8 py-6">
                              <div className="flex flex-col">
                                 <span className="font-bold text-secondary">{repair.town}</span>
                                 <span className="text-xs text-gray-400 underline decoration-primary/20">{repair.county} County</span>
                              </div>
                           </td>
                           <td className="px-8 py-6">
                              <select 
                                value={repair.status}
                                onChange={(e) => handleStatusUpdate(repair._id, e.target.value)}
                                className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border ${STATUS_COLORS[repair.status] || ''} cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none text-center`}
                              >
                                 <option value="pending">Pending</option>
                                 <option value="received">Received</option>
                                 <option value="in-progress">In Progress</option>
                                 <option value="completed">Completed</option>
                                 <option value="cancelled">Cancelled</option>
                              </select>
                           </td>
                           <td className="px-8 py-6 text-right">
                              <div className="flex items-center justify-end gap-2">
                                <button 
                                  onClick={() => setSelectedReceipt(repair)}
                                  className="p-3 bg-gray-50 rounded-xl text-gray-400 hover:text-primary hover:bg-primary/5 transition-all"
                                  title="Print Receipt"
                                >
                                   <Printer className="w-5 h-5" />
                                </button>
                                <button className="p-3 bg-gray-50 rounded-xl text-gray-400 hover:text-primary hover:bg-primary/5 transition-all">
                                   <MoreVertical className="w-5 h-5" />
                                </button>
                              </div>
                           </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                 </tbody>
              </table>
              {filteredRepairs.length === 0 && (
                <div className="p-20 text-center">
                   <AlertCircle className="w-16 h-16 text-gray-200 mx-auto mb-4" />
                   <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">No active repairs found</p>
                </div>
              )}
           </div>
        </section>
      </main>
    </div>
    </StaffGuard>

    <AnimatePresence>
      {selectedReceipt && (
        <ReceiptModal 
          repair={selectedReceipt} 
          onClose={() => setSelectedReceipt(null)} 
        />
      )}
    </AnimatePresence>
    </>
  );
}
