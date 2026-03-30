'use client';

import { motion } from 'framer-motion';
import { X, Printer, Download, ShieldCheck, MapPin, Phone, Globe, Smartphone } from 'lucide-react';

interface ReceiptModalProps {
  repair: any;
  onClose: () => void;
}

export default function ReceiptModal({ repair, onClose }: ReceiptModalProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 bg-secondary/80 backdrop-blur-md">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[3rem] shadow-2xl relative"
      >
        {/* Controls (Hidden on Print) */}
        <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md p-6 border-b border-gray-100 flex items-center justify-between print:hidden">
           <div className="flex gap-4">
              <button 
                onClick={handlePrint}
                className="bg-primary text-white font-black px-6 py-3 rounded-2xl flex items-center gap-2 hover:scale-105 transition-all shadow-lg shadow-primary/20"
              >
                <Printer className="w-5 h-5" /> Print Receipt
              </button>
              <button className="bg-gray-100 text-secondary font-bold px-6 py-3 rounded-2xl flex items-center gap-2 hover:bg-gray-200 transition-all">
                <Download className="w-5 h-5" /> Download PDF
              </button>
           </div>
           <button 
             onClick={onClose}
             className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 hover:text-rose-500 transition-colors"
           >
              <X className="w-6 h-6" />
           </button>
        </div>

        {/* The Receipt Content */}
        <div id="repair-receipt" className="p-12 md:p-20 print:p-0 bg-white min-h-[1000px] flex flex-col">
           {/* Top Header */}
           <div className="flex justify-between items-start mb-16">
              <div>
                 <h1 className="text-4xl font-black tracking-tighter text-secondary mb-2">
                    TECH<span className="text-primary italic">POINT</span>
                 </h1>
                 <p className="text-gray-400 font-bold text-[10px] uppercase tracking-[0.2em]">Authorized Hardware Hub</p>
              </div>
              <div className="text-right flex items-start gap-6">
                 <div className="hidden print:block border-2 border-secondary p-1 rounded-xl">
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(`https://techpoint.co.ke/status?id=${repair.repairId}`)}`} 
                      alt={`QR Code to track repair status for ID ${repair.repairId} at TechPoint Kenya`}
                      className="w-16 h-16"
                    />
                 </div>
                 <div>
                    <h2 className="text-2xl font-black text-secondary mb-1 uppercase">Repair Receipt</h2>
                    <p className="text-primary font-black text-sm tracking-widest">{repair.repairId}</p>
                    <p className="text-gray-400 text-[10px] font-bold mt-2 uppercase">{new Date().toLocaleDateString()}</p>
                 </div>
              </div>
           </div>

           {/* Brand Bar */}
           <div className="h-1 w-full bg-secondary mb-12 flex">
              <div className="h-full w-1/3 bg-primary" />
           </div>

           {/* Details Grid */}
           <div className="grid grid-cols-2 gap-16 mb-16">
              <div className="space-y-6">
                 <div>
                    <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Customer Details</h4>
                    <p className="text-xl font-black text-secondary underline decoration-primary/20">{repair.customerName}</p>
                    <p className="text-gray-500 font-medium">{repair.phone}</p>
                    <p className="text-gray-500 font-medium">{repair.email}</p>
                 </div>
                 <div>
                    <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Assigned Hub</h4>
                    <p className="text-secondary font-black">{repair.town} Branch</p>
                    <p className="text-gray-500 text-sm">{repair.county} County, Kenya</p>
                 </div>
              </div>

              <div className="space-y-6">
                 <div>
                    <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Hardware Information</h4>
                    <div className="flex items-center gap-3 mb-1">
                       <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-white shrink-0">
                          <Smartphone className="w-4 h-4" />
                       </div>
                       <p className="text-xl font-black text-secondary">{repair.deviceType}</p>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed">{repair.issueDescription}</p>
                 </div>
                 <div>
                    <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Service Status</h4>
                    <span className="bg-secondary text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest inline-block">
                       {repair.status}
                    </span>
                 </div>
              </div>
           </div>

           {/* Service Summary Table */}
           <div className="border border-gray-100 rounded-3xl overflow-hidden mb-16">
              <table className="w-full text-left">
                 <thead className="bg-gray-50">
                    <tr>
                       <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Service Description</th>
                       <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Coverage</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-50">
                    <tr>
                       <td className="px-8 py-6">
                          <p className="font-black text-secondary">Advanced Diagnostics & Triage</p>
                          <p className="text-xs text-gray-400">Deep system scan and hardware authentication.</p>
                       </td>
                       <td className="px-8 py-6 text-right font-black text-secondary italic">AUTHORIZED</td>
                    </tr>
                    <tr>
                       <td className="px-8 py-6">
                          <p className="font-black text-secondary">{repair.deviceType} Logic/Hardware Repair</p>
                          <p className="text-xs text-gray-400">Certified component replacement per request ID.</p>
                       </td>
                       <td className="px-8 py-6 text-right font-black text-secondary italic text-xl">LPO-2026</td>
                    </tr>
                 </tbody>
              </table>
           </div>

           {/* Terms & Warranty */}
           <div className="mt-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
              <div className="space-y-6">
                 <div className="flex items-center gap-4 p-6 bg-primary/5 border border-primary/10 rounded-2xl">
                    <ShieldCheck className="text-primary w-8 h-8 shrink-0" />
                    <div>
                       <h5 className="font-black text-secondary text-sm">90-Day Tech-Point Warranty</h5>
                       <p className="text-[10px] text-gray-500 font-medium">Valid from date of completion. Covers parts and labor quality.</p>
                    </div>
                 </div>
                 <div className="space-y-2">
                    <h5 className="text-[10px] font-black text-gray-400 uppercase tracking-widest underline">Terms of Service</h5>
                    <p className="text-[9px] text-gray-400 leading-tight">
                       This document serves as a legal proof of service and parts guarantee. TechPoint is not liable for software data loss as per our terms. 
                       Devices left for more than 45 days after completion will be moved to recycling storage.
                    </p>
                 </div>
              </div>

              <div className="text-right space-y-12">
                 <div className="space-y-6 flex flex-col items-end">
                    <div className="w-48 h-24 border-b-2 border-primary/20 flex items-center justify-center italic text-primary font-serif text-3xl opacity-50">
                       TechPoint Admin
                    </div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Authorized Signature</p>
                 </div>
                 
                 <div className="flex items-center justify-end gap-6 text-gray-300">
                    <div className="flex items-center gap-2"><MapPin className="w-3 h-3 text-primary" /> <span className="text-[9px] font-bold">Kenya Network</span></div>
                    <div className="flex items-center gap-2"><Phone className="w-3 h-3 text-primary" /> <span className="text-[9px] font-bold">+254 700 000</span></div>
                    <div className="flex items-center gap-2"><Globe className="w-3 h-3 text-primary" /> <span className="text-[9px] font-bold">techpoint.co.ke</span></div>
                 </div>
              </div>
           </div>
        </div>

        {/* Global Print Styles */}
        <style jsx global>{`
          @media print {
            body * {
              visibility: hidden;
            }
            #repair-receipt, #repair-receipt * {
              visibility: visible;
            }
            #repair-receipt {
              position: absolute;
              left: 0;
              top: 0;
              width: 100%;
              margin: 0;
              padding: 40px !important;
            }
            .print\\:hidden {
              display: none !important;
            }
          }
        `}</style>
      </motion.div>
    </div>
  );
}
