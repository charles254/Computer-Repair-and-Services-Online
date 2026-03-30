import { Laptop, Smartphone, Cpu, ShieldCheck, Database, Settings, Shield, Zap, CheckCircle2 } from "lucide-react";

export interface RepairService {
  slug: string;
  name: string;
  desc: string;
  details: string;
  benefits: string[];
  priceRange: string;
  turnaround: string;
  devices: string[];
  processSteps: string[];
  faqs: { q: string; a: string }[];
}

export const REPAIR_SERVICES_DATA: RepairService[] = [
  {
    slug: "screen-replacement",
    name: "Screen Replacement",
    desc: "Premium display repair for all major brands including MacBook, HP, Dell, and Lenovo.",
    details: "We use only A+ Grade displays with perfect color calibration and 100% brightness matching. Our technicians perform a full bezel disassembly, clean the internal frame, replace the LCD/LED panel, and recalibrate brightness sensors to factory specifications.",
    benefits: ["Zero dead pixels", "Original backlight quality", "Same-day installation"],
    priceRange: "KES 3,500 - KES 25,000",
    turnaround: "2-4 hours",
    devices: ["MacBook Pro", "MacBook Air", "HP Pavilion", "Dell XPS", "Lenovo ThinkPad", "ASUS ZenBook"],
    processSteps: ["Free diagnostic assessment", "Screen grade selection (OEM or A+ aftermarket)", "Bezel removal and frame cleaning", "Panel installation and ribbon cable connection", "Brightness calibration and dead pixel test", "Quality assurance and final inspection"],
    faqs: [
      { q: "How do I know if my screen needs replacing?", a: "Common signs include visible cracks, black spots, color distortion, flickering, or lines running across the display. If your screen is physically intact but dim, it may be a backlight issue which can be repaired separately." },
      { q: "Will I lose my data during a screen replacement?", a: "No. Screen replacement does not affect your storage drive or data. Your files, programs, and settings remain untouched throughout the repair." },
      { q: "Do you use original manufacturer screens?", a: "We offer both OEM (original manufacturer) and A+ grade aftermarket screens. Both options come with our 90-day warranty. OEM screens match factory specs exactly, while A+ alternatives offer excellent quality at a lower price." },
      { q: "How long does a screen replacement take?", a: "Most laptop screen replacements are completed within 2-4 hours. MacBook Retina displays may take slightly longer due to the adhesive removal process." }
    ]
  },
  {
    slug: "battery-replacement",
    name: "Battery Replacement",
    desc: "Original OEM battery installations to restore your laptop's mobility.",
    details: "High-cycle count original batteries for long-lasting daily use. We test each replacement battery for capacity, charge cycles, and thermal safety before installation. Our process includes cleaning battery contacts, recalibrating the charge controller, and running a full charge-discharge cycle.",
    benefits: ["Genuine OEM cells", "90-day warranty", "Free internal cleaning"],
    priceRange: "KES 2,500 - KES 18,000",
    turnaround: "1-2 hours",
    devices: ["MacBook Pro (all models)", "MacBook Air", "HP EliteBook", "Dell Latitude", "Lenovo ThinkPad", "ASUS VivoBook"],
    processSteps: ["Battery health diagnostic and capacity test", "Matching correct OEM battery model", "Safe removal of swollen or depleted battery", "Contact cleaning and thermal pad replacement", "New battery installation and connector seating", "Charge calibration cycle and health verification"],
    faqs: [
      { q: "How do I know my battery needs replacing?", a: "Warning signs include battery life under 2 hours, unexpected shutdowns, a swelling or bulging trackpad area, or macOS/Windows showing 'Service Battery' warnings. We offer free battery health diagnostics." },
      { q: "Can a swollen battery damage my laptop?", a: "Yes. A swollen battery can crack the trackpad, bend the chassis, or in rare cases pose a fire risk. If you notice your laptop rocking on a flat surface or the trackpad feels raised, bring it in immediately." },
      { q: "How long will the new battery last?", a: "A quality OEM replacement battery typically lasts 3-5 years or 800-1000 charge cycles with normal use. Battery lifespan depends on usage patterns and charging habits." }
    ]
  },
  {
    slug: "keyboard-repair",
    name: "Keyboard Repair",
    desc: "Fixing sticky keys, broken switches, or complete keyboard failures.",
    details: "Precise replacements for backlit and standard keyboards across all laptop models. We handle everything from individual key cap and scissor mechanism replacements to full keyboard assembly swaps. For liquid spill damage, we ultrasonically clean the keyboard membrane before determining if a replacement is needed.",
    benefits: ["Authentic key travel", "Backlight restoration", "Spill-cleanup included"],
    priceRange: "KES 2,000 - KES 15,000",
    turnaround: "2-3 hours",
    devices: ["MacBook (butterfly & scissor)", "HP Pavilion", "Dell Inspiron", "Lenovo IdeaPad", "ThinkPad", "ASUS"],
    processSteps: ["Key mechanism inspection and failure diagnosis", "Individual key or full keyboard assessment", "Top case disassembly (MacBook) or keyboard removal", "Replacement keyboard installation and ribbon cable connection", "Backlight function test across all zones", "Typing test and key travel verification"],
    faqs: [
      { q: "Can you fix just one key or do I need a whole keyboard?", a: "For most laptops, individual keys and their scissor/butterfly mechanisms can be replaced separately. However, if multiple keys are affected or there is liquid damage beneath the membrane, a full keyboard replacement is more reliable and cost-effective." },
      { q: "My keyboard works but some keys feel mushy. Can this be fixed?", a: "Mushy keys typically indicate a worn scissor mechanism or debris underneath. We can replace individual mechanisms and clean under the keys to restore the original tactile feel." },
      { q: "Do you fix MacBook butterfly keyboard issues?", a: "Yes. We handle all butterfly keyboard models (2015-2019 MacBook Pro/Air) including stuck keys, double-typing, and unresponsive keys. We can replace with the improved scissor mechanism where applicable." }
    ]
  },
  {
    slug: "charging-port",
    name: "Charging Port Repair",
    desc: "Fixing loose connections, broken pins, or complete power failure at the port level.",
    details: "We replace individual DC-IN jacks and Type-C connectors with high-durability reinforced components. Our micro-soldering technicians handle both through-hole and surface-mount charging ports, ensuring solid power delivery and fast charging capability after repair.",
    benefits: ["Reinforced solder joints", "Original power delivery", "Lifetime port warranty"],
    priceRange: "KES 1,500 - KES 8,000",
    turnaround: "1-3 hours",
    devices: ["MacBook (USB-C/MagSafe)", "HP (barrel jack/USB-C)", "Dell (barrel jack/USB-C)", "Lenovo (slim tip/USB-C)", "Samsung", "ASUS"],
    processSteps: ["Power delivery diagnostic with multimeter", "Port type identification and part sourcing", "Board-level desoldering of damaged port", "Pad cleaning and flux application", "New port soldering with reinforced joints", "Charge test at full wattage and cable fit verification"],
    faqs: [
      { q: "How do I know if my charging port is damaged?", a: "Signs include having to wiggle the charger to get it to work, intermittent charging, the charger falling out easily, visible damage to the port, or no charging at all despite the charger working on other devices." },
      { q: "Can a damaged charging port harm my battery?", a: "Yes. A faulty port can cause incomplete charging cycles, trickle charging, or voltage irregularities that degrade battery health over time. Early repair prevents secondary damage." },
      { q: "Do you repair USB-C and MagSafe ports?", a: "We repair all port types including USB-C, MagSafe (all generations), barrel jacks, and proprietary connectors from HP, Dell, and Lenovo." }
    ]
  },
  {
    slug: "macbook-pro",
    name: "MacBook Pro Repair",
    desc: "Specialized service for all MacBook Pro models (Intel, M1, M2, M3).",
    details: "Certified logic board, screen, and battery repairs for Apple's flagship workstation. We maintain component-level repair capability for all MacBook Pro generations from 2012 onwards, including Retina display repairs, Touch Bar replacements, and Apple Silicon diagnostics.",
    benefits: ["Apple-certified tools", "Logic board expertise", "No data loss guarantee"],
    priceRange: "KES 3,000 - KES 45,000",
    turnaround: "Same day - 3 days",
    devices: ["MacBook Pro 13\" (2012-2024)", "MacBook Pro 14\" (2021-2024)", "MacBook Pro 15\" (2012-2019)", "MacBook Pro 16\" (2019-2024)"],
    processSteps: ["Apple diagnostics scan and visual inspection", "Component-level fault isolation", "Micro-soldering or module replacement", "Thermal paste renewal and fan cleaning", "Full system test including stress benchmarks", "macOS verification and customer handover"],
    faqs: [
      { q: "Can you repair M1/M2/M3 MacBook Pros?", a: "Yes. While Apple Silicon models have fewer user-replaceable components, we perform screen replacements, battery swaps, keyboard repairs, port repairs, and data recovery on all Apple Silicon MacBook Pros." },
      { q: "Is it worth repairing an older MacBook Pro?", a: "Generally yes, if the repair cost is under 50% of a comparable replacement. MacBook Pros from 2015 onwards still handle everyday tasks well. We provide honest assessments and will advise if replacement makes more sense." },
      { q: "Will I lose my data during the repair?", a: "We prioritize data safety in every repair. For storage-related issues, we create a backup before any work begins. For non-storage repairs (screen, battery, keyboard), your data is never at risk." },
      { q: "Do you use genuine Apple parts?", a: "We use a mix of genuine Apple parts and high-quality certified alternatives depending on availability and your budget preference. Both options are covered by our 90-day warranty." }
    ]
  },
  {
    slug: "macbook-air",
    name: "MacBook Air Repair",
    desc: "Performance and hardware services for the world's most popular thin-and-light.",
    details: "We fix everything from cracked screens to liquid-damaged logic boards on all MBA models. Our technicians are trained in the specific disassembly procedures for each MacBook Air generation, including the adhesive-bonded displays on M1/M2 models.",
    benefits: ["Retina display masters", "Keyboard replacements", "Hinge stabilization"],
    priceRange: "KES 2,500 - KES 35,000",
    turnaround: "Same day - 2 days",
    devices: ["MacBook Air 11\" (2010-2015)", "MacBook Air 13\" (2010-2024)", "MacBook Air 15\" (2023-2024)", "MacBook Air M1/M2/M3"],
    processSteps: ["Model identification and diagnostic scan", "Fault isolation and repair quotation", "Careful disassembly with anti-static precautions", "Component repair or replacement", "Reassembly with new adhesive seals where needed", "Full system test and cosmetic inspection"],
    faqs: [
      { q: "My MacBook Air screen has a crack but still works. Should I replace it?", a: "A cracked screen can worsen over time from thermal expansion and flexing. Even if it works now, the crack can spread to affect more of the display. Early replacement prevents further damage and potential liquid ingress." },
      { q: "Can you upgrade MacBook Air storage or RAM?", a: "On pre-2018 models, SSD upgrades are possible. On M1/M2/M3 MacBook Airs, storage and RAM are soldered to the logic board and cannot be upgraded after purchase." },
      { q: "How much does a MacBook Air screen replacement cost?", a: "Pricing varies by model and screen type. Air 13\" screens range from KES 8,000-18,000 depending on the generation. M1/M2 Retina displays are at the higher end due to the adhesive-bonded assembly." }
    ]
  },
  {
    slug: "logic-board",
    name: "Logic Board Repair",
    desc: "Micro-soldering and IC replacement at the component level.",
    details: "Don't replace the whole board. We fix individual components like PMICs, MOSFETs, capacitors, and resistors using precision hot-air and soldering stations. Our board-level diagnostics identify the exact failed component, saving you thousands compared to full board replacement.",
    benefits: ["Save 70% vs replacement", "Advanced diagnostics", "High success rate"],
    priceRange: "KES 5,000 - KES 30,000",
    turnaround: "2-5 days",
    devices: ["MacBook Pro/Air (all models)", "HP motherboards", "Dell motherboards", "Lenovo motherboards", "Gaming laptop boards"],
    processSteps: ["Visual inspection under microscope for burnt or corroded components", "Schematic-guided voltage rail testing", "Faulty component identification using thermal imaging", "Precision desoldering with hot-air station", "New component soldering and flux cleaning", "Power-on test and extended stability verification"],
    faqs: [
      { q: "How is logic board repair different from replacement?", a: "Repair fixes the specific failed component (a capacitor, IC chip, or connector) on your existing board. Replacement swaps the entire board. Repair typically costs 30-70% less and preserves your data since the storage stays untouched." },
      { q: "What is the success rate for logic board repair?", a: "Our success rate is approximately 85-90% for liquid damage cases and 90-95% for non-liquid failures. If we cannot repair the board, you pay only the diagnostic fee." },
      { q: "How long does logic board repair take?", a: "Board-level repairs typically take 2-5 business days. Complex multi-component failures or hard-to-source IC replacements may take longer. We provide timeline estimates after initial diagnosis." }
    ]
  },
  {
    slug: "liquid-damage",
    name: "Liquid Damage Recovery",
    desc: "Advanced ultrasonic cleaning and oxidation removal for spilled-on electronics.",
    details: "Professional 72-hour recovery process including board-level repair and component drying. We use pharmaceutical-grade isopropyl alcohol and ultrasonic baths to remove all corrosion and mineral deposits. Each board is inspected under a microscope to identify and replace any components damaged by short circuits.",
    benefits: ["95% Success rate", "Data rescue priority", "Deep chemical cleaning"],
    priceRange: "KES 4,000 - KES 25,000",
    turnaround: "3-5 days",
    devices: ["All laptops", "MacBooks", "Keyboards", "Desktop components", "Gaming consoles"],
    processSteps: ["Immediate power-off verification (critical first step)", "Full disassembly and component separation", "Ultrasonic cleaning in isopropyl alcohol bath", "Microscope inspection for corrosion and short circuits", "Component-level repair of damaged ICs and connectors", "72-hour controlled drying and reassembly", "Full system test and corrosion prevention treatment"],
    faqs: [
      { q: "What should I do immediately after spilling liquid on my laptop?", a: "Power off immediately (hold power button 5 seconds), unplug the charger, flip the laptop upside down to drain, and do NOT try to turn it back on. Bring it to us as quickly as possible — the first 24 hours are critical for recovery success." },
      { q: "Does rice actually help dry out a laptop?", a: "No. Rice does not effectively absorb moisture from inside electronics and can leave starch residue in ports and vents. Professional ultrasonic cleaning is far more effective at removing liquid and preventing corrosion." },
      { q: "Can you recover data from a liquid-damaged laptop?", a: "In most cases, yes. Even if the logic board is beyond repair, we can often extract data directly from the storage drive. Data recovery is always our first priority before attempting hardware repair." }
    ]
  },
  {
    slug: "ssd-upgrade",
    name: "SSD Storage Upgrade",
    desc: "Replace slow HDDs with high-speed NVMe/SATA SSDs for 10x speed boost.",
    details: "Move your data seamlessly to a new, larger drive while keeping all programs and files. We clone your existing drive sector-by-sector, so your new SSD boots into your exact same desktop with all applications, settings, and files intact. No reinstallation required.",
    benefits: ["10x Speed increase", "3-Year drive warranty", "Clone service included"],
    priceRange: "KES 3,000 - KES 15,000",
    turnaround: "1-2 hours",
    devices: ["Any laptop with HDD", "Desktop PCs", "MacBook Pro (pre-2018)", "MacBook Air (pre-2018)", "HP/Dell/Lenovo (all models)"],
    processSteps: ["Current drive health assessment and speed benchmark", "SSD selection based on interface (NVMe/SATA/M.2)", "Full disk clone with sector verification", "Physical drive swap and secure mounting", "Boot verification and speed benchmark comparison", "Old drive returned to customer or securely wiped"],
    faqs: [
      { q: "How much faster will my computer be with an SSD?", a: "Dramatically faster. Boot times typically drop from 2-3 minutes to 15-20 seconds. Application launches, file transfers, and overall system responsiveness improve by 5-10x. An SSD upgrade is the single most impactful performance improvement for any computer." },
      { q: "Will I lose my files during the upgrade?", a: "No. We perform a complete sector-by-sector clone of your existing drive. Your new SSD will boot into your exact same desktop with all files, programs, and settings preserved." },
      { q: "What size SSD should I get?", a: "We recommend at least matching your current drive size. For most users, 500GB provides good value. If you work with large files (video, photography), 1TB or 2TB is recommended. We'll advise based on your current usage." }
    ]
  },
  {
    slug: "ram-upgrade",
    name: "RAM Memory Upgrade",
    desc: "Increase your computer's multitasking capability with high-frequency RAM.",
    details: "Certified memory upgrades for video editing, gaming, and professional workflows. We match RAM specifications exactly — speed, voltage, and timings — to ensure compatibility and stability. Dual-channel configurations are set up where supported for maximum bandwidth.",
    benefits: ["Zero lag multitasking", "Lifetime RAM warranty", "Brand-matched timings"],
    priceRange: "KES 2,000 - KES 12,000",
    turnaround: "30 minutes - 1 hour",
    devices: ["Desktop PCs (all)", "HP laptops", "Dell laptops", "Lenovo ThinkPad/IdeaPad", "ASUS laptops", "Acer laptops"],
    processSteps: ["Current RAM configuration scan (speed, capacity, slots)", "Compatible module selection and sourcing", "Static-safe installation procedure", "BIOS verification of new memory", "Stability test with memory diagnostic tools", "Performance verification and documentation"],
    faqs: [
      { q: "How do I know if I need more RAM?", a: "If your computer slows down with multiple tabs or applications open, takes a long time to switch between programs, or shows high memory usage in Task Manager/Activity Monitor, you likely need more RAM." },
      { q: "Can all laptops have their RAM upgraded?", a: "Not all. Most modern MacBooks (2012+) and some ultrabooks have RAM soldered to the motherboard. Most HP, Dell, Lenovo, and ASUS business/gaming laptops have upgradeable RAM slots. We can check your model for free." },
      { q: "How much RAM do I need?", a: "8GB is minimum for general use in 2024+. 16GB is recommended for multitasking and light creative work. 32GB+ is ideal for video editing, 3D rendering, and running virtual machines." }
    ]
  },
  {
    slug: "gpu-repair",
    name: "GPU & Graphics Repair",
    desc: "Fixing artifacts, screen lines, and thermal issues on dedicated graphics chips.",
    details: "BGA reballing and precision soldering for MacBook GPUs and high-end gaming laptops. We address the root cause of GPU failures — typically thermal degradation of solder joints — using professional rework stations with controlled temperature profiles to prevent board warping.",
    benefits: ["Precision reballing", "Improved thermal paste", "90-Day stress warranty"],
    priceRange: "KES 5,000 - KES 20,000",
    turnaround: "3-5 days",
    devices: ["MacBook Pro (15\"/16\" with dGPU)", "Gaming laptops (ASUS ROG, MSI, Acer Predator)", "Desktop graphics cards", "Workstation GPUs"],
    processSteps: ["Visual artifact documentation and diagnostic", "Thermal imaging to locate hotspots", "GPU die exposure and old solder removal", "BGA reballing with leaded solder balls", "Controlled reflow with precise temperature profile", "Extended stress test (24hr GPU benchmark)"],
    faqs: [
      { q: "What are the signs of a failing GPU?", a: "Common symptoms include screen artifacts (random colored pixels, lines, or blocks), screen freezing during graphics-intensive tasks, blue/green screen crashes, no display output, or the laptop running extremely hot." },
      { q: "Is GPU repair permanent?", a: "Our BGA reballing process using leaded solder (which has better thermal fatigue resistance) typically provides 1-3 years of additional lifespan. We include improved thermal paste and padding to address the root thermal cause." },
      { q: "Can you repair desktop graphics cards?", a: "Yes. We repair desktop GPUs including NVIDIA and AMD cards. Common fixes include BGA reballing, capacitor replacement, fan replacement, and BIOS reflashing." }
    ]
  },
  {
    slug: "custom-pc",
    name: "Custom PC Building",
    desc: "Professional assembly and optimization for gaming and workstation builds.",
    details: "Cable management, BIOS tuning, and stress testing for your dream hardware setup. We build PCs for every use case — from budget office machines to high-end gaming rigs and professional content creation workstations. Every build includes thermal optimization and stability testing.",
    benefits: ["Perfect cable routing", "Thermal optimization", "Plug-and-play ready"],
    priceRange: "KES 5,000 - KES 15,000 (assembly fee)",
    turnaround: "1-2 days",
    devices: ["Gaming PCs", "Workstations", "Office PCs", "Home theater PCs", "Server builds"],
    processSteps: ["Component compatibility verification", "Case preparation and standoff installation", "Motherboard, CPU, and cooler mounting", "RAM, GPU, and storage installation", "Cable management and airflow optimization", "BIOS configuration and OS installation", "24-hour stress test and thermal monitoring"],
    faqs: [
      { q: "Can I bring my own parts for assembly?", a: "Absolutely. Most customers bring their own components and we handle professional assembly, cable management, BIOS setup, and stress testing. We can also source parts at competitive prices if needed." },
      { q: "How long does a custom PC build take?", a: "Standard builds are completed within 1-2 business days. This includes assembly, cable management, BIOS configuration, OS installation, driver updates, and a full 24-hour stress test." },
      { q: "Do you offer build consultation?", a: "Yes. If you're unsure about component selection, we provide free consultation based on your budget and intended use case (gaming, video editing, office work, etc.)." }
    ]
  },
  {
    slug: "data-recovery",
    name: "Advanced Data Recovery",
    desc: "Retrieving critical files from failed HDDs, SSDs, and formatted drives.",
    details: "Our clean-room environment ensures the best chance of recovery for physical and logical drive failures. We handle everything from accidentally deleted files to mechanically failed hard drives with clicking or grinding noises. All recovery work is performed on cloned images to protect the original media.",
    benefits: ["No recovery, no fee", "Strict confidentiality", "Secure backup delivery"],
    priceRange: "KES 5,000 - KES 35,000",
    turnaround: "2-7 days",
    devices: ["Internal HDDs", "Internal SSDs", "External hard drives", "USB flash drives", "SD cards", "RAID arrays"],
    processSteps: ["Drive assessment and failure type classification", "Bit-level disk imaging to prevent further degradation", "Logical recovery (deleted files, formatted partitions)", "Physical recovery (head replacement, platter transplant) if needed", "File integrity verification and catalog review", "Secure delivery on encrypted external drive"],
    faqs: [
      { q: "Can you recover data from a drive that clicks or makes grinding noises?", a: "Often yes. Clicking typically indicates a head failure, which we can address with head replacement in our clean-room environment. Success rates for mechanical failures are approximately 70-85% depending on severity." },
      { q: "Can you recover data from an SSD?", a: "SSD recovery is possible but more complex than HDD recovery. We can recover from logical failures (deletion, formatting, corruption) with high success rates. Physical SSD failures (controller or NAND chip failure) are more challenging but still attempted." },
      { q: "How is my data kept confidential?", a: "All recovered data is handled under strict confidentiality protocols. We sign NDAs upon request, recovered data is stored on encrypted drives, and all working copies are securely wiped after customer collection." }
    ]
  },
  {
    slug: "system-optimization",
    name: "System Optimization",
    desc: "Deep-level software tuning to restore factory-speed performance.",
    details: "Removing bloatware, optimizing registry, and updating all firmware and drivers. Our optimization process addresses every layer of your system — from BIOS settings and startup programs to browser extensions and scheduled tasks that silently consume resources.",
    benefits: ["Boot speed boost", "Cleaner UI feel", "Security hardening"],
    priceRange: "KES 1,500 - KES 5,000",
    turnaround: "2-4 hours",
    devices: ["Windows PCs and laptops", "macOS computers", "Desktop workstations"],
    processSteps: ["System performance baseline benchmark", "Startup program audit and cleanup", "Bloatware and unused application removal", "Driver and firmware updates", "Disk cleanup and defragmentation (HDD) or TRIM (SSD)", "Security audit and antivirus verification", "Post-optimization benchmark comparison"],
    faqs: [
      { q: "Why is my computer so slow?", a: "Common causes include too many startup programs, bloatware, outdated drivers, insufficient RAM, a fragmented HDD, or malware running in the background. Our diagnostic identifies the specific bottleneck and addresses it." },
      { q: "How often should I optimize my computer?", a: "We recommend a professional optimization every 12-18 months for general users, or every 6 months for heavy users. Between visits, keeping your OS and drivers updated and avoiding unnecessary software installations helps maintain performance." },
      { q: "Will optimization delete my files?", a: "No. We only remove junk files (temporary files, cache, logs) and unwanted software. Your personal files, documents, photos, and installed applications are preserved. We always confirm before removing anything." }
    ]
  },
  {
    slug: "laptop-repair",
    name: "Laptop & Computer Repair",
    desc: "Complete hardware and software solutions for all laptop and desktop brands.",
    details: "Universal support for HP, Dell, Lenovo, and custom PCs with certified original parts. Whether it is a hardware failure, software issue, or performance problem, our technicians diagnose and resolve issues across all major brands and operating systems.",
    benefits: ["All brands supported", "Same-day service", "Genuine parts"],
    priceRange: "KES 1,500 - KES 30,000",
    turnaround: "Same day - 2 days",
    devices: ["HP (Pavilion, EliteBook, Spectre, Omen)", "Dell (XPS, Latitude, Inspiron, Alienware)", "Lenovo (ThinkPad, IdeaPad, Legion, Yoga)", "ASUS (ZenBook, ROG, VivoBook)", "Acer (Aspire, Predator, Swift)", "Custom-built PCs"],
    processSteps: ["Intake inspection and symptom documentation", "Comprehensive hardware diagnostic", "Software and OS health check", "Repair quotation with parts breakdown", "Repair execution with certified parts", "Quality assurance testing and customer walkthrough"],
    faqs: [
      { q: "Do you repair all laptop brands?", a: "Yes. We service HP, Dell, Lenovo, ASUS, Acer, MSI, Samsung, Toshiba, and all other major brands. We also repair custom-built desktop PCs." },
      { q: "How much does a typical laptop repair cost?", a: "Costs vary by issue. Software repairs start from KES 1,500, while hardware repairs like screen or motherboard work range from KES 3,000-30,000. We always provide a quote before starting any work." },
      { q: "Do you offer pickup and delivery?", a: "Yes, for repairs within Nairobi and select county hubs. Contact us for courier service availability in your area." }
    ]
  },
  {
    slug: "os-install",
    name: "OS Installation",
    desc: "Clean installation of Windows 10/11 or macOS with driver optimization.",
    details: "Complete system refreshes with data backup and full software suites included. We configure your new OS installation with all necessary drivers, essential software, and security updates. For dual-boot setups, we handle partition management and bootloader configuration.",
    benefits: ["Latest versions", "Driver optimization", "No data loss options"],
    priceRange: "KES 1,500 - KES 5,000",
    turnaround: "2-4 hours",
    devices: ["Windows PCs and laptops", "MacBooks and iMacs", "Dual-boot configurations", "Linux installations"],
    processSteps: ["Data backup verification (if preserving files)", "Boot media creation with latest OS version", "Partition setup and clean installation", "Driver installation and hardware verification", "Windows/macOS activation and updates", "Essential software installation and user account setup"],
    faqs: [
      { q: "Will I lose my files if I reinstall the OS?", a: "Not necessarily. We offer both clean installs (fresh start, files backed up separately) and in-place reinstalls (preserving your files and programs). We always back up your data before any OS work." },
      { q: "Should I upgrade to Windows 11?", a: "If your hardware meets the requirements (TPM 2.0, 8th gen Intel or newer), Windows 11 offers improved security and modern features. We check compatibility and advise whether upgrading makes sense for your specific hardware." },
      { q: "Can you install Linux alongside Windows?", a: "Yes. We set up dual-boot configurations with proper partition management and GRUB bootloader configuration. Popular distributions we install include Ubuntu, Fedora, and Linux Mint." }
    ]
  },
  {
    slug: "virus-removal",
    name: "Virus & Malware Removal",
    desc: "Complete eradication of ransomware, spyware, and malicious files.",
    details: "Deep system cleaning followed by premium security installation to prevent future infection. We use multiple scanning engines and manual inspection techniques to identify and remove all types of malware including rootkits, trojans, adware, and browser hijackers that evade standard antivirus software.",
    benefits: ["100% Malware free", "Antivirus included", "Password safety audit"],
    priceRange: "KES 2,000 - KES 8,000",
    turnaround: "2-6 hours",
    devices: ["Windows PCs and laptops", "macOS computers", "Servers"],
    processSteps: ["Boot into safe mode for initial assessment", "Multi-engine malware scan (offline and online)", "Manual registry and startup inspection", "Malware quarantine and removal", "System file integrity verification", "Security software installation and configuration", "Browser cleanup and password safety audit"],
    faqs: [
      { q: "How do I know if my computer has a virus?", a: "Warning signs include unexpected pop-ups, browser redirects, dramatically slow performance, unknown programs appearing, high CPU/disk usage when idle, or ransomware messages demanding payment." },
      { q: "Can you remove ransomware?", a: "We can remove the ransomware infection itself. File recovery depends on the encryption type used. In some cases, decryption tools exist. We always attempt data recovery before recommending a clean OS install as a last resort." },
      { q: "What antivirus do you recommend?", a: "For most users, the built-in Windows Defender (Windows Security) combined with safe browsing habits provides excellent protection. For businesses, we recommend enterprise solutions like Bitdefender or ESET. We configure whichever solution you prefer." }
    ]
  }
];

export const getServiceBySlug = (slug: string) => {
  return REPAIR_SERVICES_DATA.find(s => s.slug === slug);
};
