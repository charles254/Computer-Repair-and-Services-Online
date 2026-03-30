import { Laptop, Smartphone, Cpu, ShieldCheck, Database, Settings, Shield, Zap, CheckCircle2 } from "lucide-react";

export const REPAIR_SERVICES_DATA = [
  { 
    slug: "screen-replacement", 
    name: "Screen Replacement", 
    desc: "Premium display repair for all major brands including MacBook, HP, Dell, and Lenovo.",
    details: "We use only A+ Grade displays with perfect color calibration and 100% brightness matching.",
    benefits: ["Zero dead pixels", "Original backlight quality", "Same-day installation"]
  },
  { 
    slug: "battery-replacement", 
    name: "Battery Replacement", 
    desc: "Original OEM battery installations to restore your laptop's mobility.",
    details: "High-cycle count original batteries for long-lasting daily use.",
    benefits: ["Genuine OEM cells", "90-day warranty", "Free internal cleaning"]
  },
  { 
    slug: "keyboard-repair", 
    name: "Keyboard Repair", 
    desc: "Fixing sticky keys, broken switches, or complete keyboard failures.",
    details: "Precise replacements for backlit and standard keyboards across all laptop models.",
    benefits: ["Authentic key travel", "Backlight restoration", "Spill-cleanup included"]
  },
  { 
    slug: "charging-port", 
    name: "Charging Port Repair", 
    desc: "Fixing loose connections, broken pins, or complete power failure at the port level.",
    details: "We replace individual DC-IN jacks and Type-C connectors with high-durability reinforced components.",
    benefits: ["Reinforced solder joints", "Original power delivery", "Lifetime port warranty"]
  },
  { 
    slug: "macbook-pro", 
    name: "MacBook Pro Repair", 
    desc: "Specialized service for all MacBook Pro models (Intel, M1, M2, M3).",
    details: "Certified logic board, screen, and battery repairs for Apple's flagship workstation.",
    benefits: ["Apple-certified tools", "Logic board expertise", "No data loss guarantee"]
  },
  { 
    slug: "macbook-air", 
    name: "MacBook Air Repair", 
    desc: "Performance and hardware services for the world's most popular thin-and-light.",
    details: "We fix everything from cracked screens to liquid-damaged logic boards on all MBA models.",
    benefits: ["Retina display masters", "Keyboard replacements", "Hinge stabilization"]
  },
  { 
    slug: "logic-board", 
    name: "Logic Board Repair", 
    desc: "Micro-soldering and IC replacement at the component level.",
    details: "Don't replace the whole board. We fix individual components like PMICs and MOSFETs.",
    benefits: ["Save 70% vs replacement", "Advanced diagnostics", "High success rate"]
  },
  { 
    slug: "liquid-damage", 
    name: "Liquid Damage Recovery", 
    desc: "Advanced ultrasonic cleaning and oxidation removal for spilled-on electronics.",
    details: "Professional 72-hour recovery process including board-level repair and component drying.",
    benefits: ["95% Success rate", "Data rescue priority", "Deep chemical cleaning"]
  },
  { 
    slug: "ssd-upgrade", 
    name: "SSD Storage Upgrade", 
    desc: "Replace slow HDDs with high-speed NVMe/SATA SSDs for 10x speed boost.",
    details: "Move your data seamlessly to a new, larger drive while keeping all programs and files.",
    benefits: ["10x Speed increase", "3-Year drive warranty", "Clone service included"]
  },
  { 
    slug: "ram-upgrade", 
    name: "RAM Memory Upgrade", 
    desc: "Increase your computer's multitasking capability with high-frequency RAM.",
    details: "Certified memory upgrades for video editing, gaming, and professional workflows.",
    benefits: ["Zero lag multitasking", "Lifetime RAM warranty", "Brand-matched timings"]
  },
  { 
    slug: "gpu-repair", 
    name: "GPU & Graphics Repair", 
    desc: "Fixing artifacts, screen lines, and thermal issues on dedicated graphics chips.",
    details: "BGA reballing and precision soldering for MacBook GPUs and high-end gaming laptops.",
    benefits: ["Precision reballing", "Improved thermal paste", "90-Day stress warranty"]
  },
  { 
    slug: "custom-pc", 
    name: "Custom PC Building", 
    desc: "Professional assembly and optimization for gaming and workstation builds.",
    details: "Cable management, BIOS tuning, and stress testing for your dream hardware setup.",
    benefits: ["Perfect cable routing", "Thermal optimization", "Plug-and-play ready"]
  },
  { 
    slug: "data-recovery", 
    name: "Advanced Data Recovery", 
    desc: "Retrieving critical files from failed HDDs, SSDs, and formatted drives.",
    details: "Our clean-room environment ensures the best chance of recovery for physical and logical drive failures.",
    benefits: ["No recovery, no fee", "Strict confidentiality", "Secure backup delivery"]
  },
  {
    slug: "system-optimization",
    name: "System Optimization",
    desc: "Deep-level software tuning to restore factory-speed performance.",
    details: "Removing bloatware, optimizing registry, and updating all firmware and drivers.",
    benefits: ["Boot speed boost", "Cleaner UI feel", "Security hardening"]
  },
  {
    slug: "laptop-repair",
    name: "Laptop & Computer Repair",
    desc: "Complete hardware and software solutions for all laptop and desktop brands.",
    details: "Universal support for HP, Dell, Lenovo, and custom PCs with certified original parts.",
    benefits: ["All brands supported", "Same-day service", "Genuine parts"]
  },
  {
    slug: "os-install",
    name: "OS Installation",
    desc: "Clean installation of Windows 10/11 or macOS with driver optimization.",
    details: "Complete system refreshes with data backup and full software suites included.",
    benefits: ["Latest versions", "Driver optimization", "No data loss options"]
  },
  {
    slug: "virus-removal",
    name: "Virus & Malware Removal",
    desc: "Complete eradication of ransomware, spyware, and malicious files.",
    details: "Deep system cleaning followed by premium security installation to prevent future infection.",
    benefits: ["100% Malware free", "Antivirus included", "Password safety audit"]
  }
];

export const getServiceBySlug = (slug: string) => {
  return REPAIR_SERVICES_DATA.find(s => s.slug === slug);
};
