export interface DetailFeature {
  title: string;
  desc: string;
}

export interface DetailBenefit {
  title: string;
  desc: string;
}

export interface DetailRecord {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  iconName: string;
  accentColor: string;
  accentColorRgb: string;
  features: DetailFeature[];
  benefits: DetailBenefit[];
}

export const productsData: Record<string, DetailRecord> = {
  cafes: {
    id: "cafes",
    title: "Cafe Billing Software",
    category: "Billing Software",
    description: "Perfect billing solution for cafes, bistros, and coffee shops. Track sales, manage counter receipts, and handle split bills effortlessly.",
    longDescription: "LEKA Cafe Billing Software is designed specifically for fast-paced cafes and coffee shops. It enables quick checkout, table-side ordering, loyalty program integration, and ingredients tracking to streamline your cafe operations and boost service speed.",
    iconName: "Coffee",
    accentColor: "#5f27cd",
    accentColorRgb: "95, 39, 205",
    features: [
      { title: "Split-Bill Checkout", desc: "Allows customers to split billing by item or count quickly, making group checkouts simple." },
      { title: "Table & Floor Layout", desc: "Visual map of tables to manage active seating, pending orders, and guest service times." },
      { title: "Ingredient Level Tracking", desc: "Monitor raw materials like milk, coffee beans, and sugar with auto-alerts when stock runs low." },
      { title: "Loyalty & Discounts", desc: "Set up repeat-customer point rewards and custom coupons directly at checkout." }
    ],
    benefits: [
      { title: "Faster Turnaround", desc: "Quick-click billing keys reduce order processing times, keeping checkout queues short." },
      { title: "Wastage Control", desc: "Accurate tracking of recipe ingredients helps prevent kitchen waste and theft." },
      { title: "Insightful Reports", desc: "Analyze peak sales hours and identify best-selling products to optimize cafe staffing." }
    ]
  },
  bakeries: {
    id: "bakeries",
    title: "Bakery Billing Software",
    category: "Billing Software",
    description: "Manage bakery sales, recipes, bulk pre-orders, and batch-wise expiry tracking with ease.",
    longDescription: "LEKA Bakery Billing Software helps bakeries manage production schedules, ingredient cost calculations, and advance orders for custom cakes. It features automatic reminders for fresh batches and controls stock expiration.",
    iconName: "Cake",
    accentColor: "#ff9f43",
    accentColorRgb: "255, 159, 67",
    features: [
      { title: "Batch & Expiry Alert", desc: "Track shelf life of cakes, breads, and pastries, with automatic system warnings for expiring items." },
      { title: "Custom Cake Booking", desc: "Log advance bookings for birthday cakes, detailing custom weights, icing notes, and deposit amounts." },
      { title: "Recipe Cost Calculator", desc: "Calculate margins by breaking down production costs for each individual pastry or bun." },
      { title: "Bulk Billing & Delivery", desc: "Manage corporate wholesale orders, dispatch logs, and balance payments." }
    ],
    benefits: [
      { title: "Guaranteed Freshness", desc: "Automated batch alerts ensure only fresh products are displayed and sold." },
      { title: "Advance Booking Security", desc: "Never lose a custom order note or deposit history with a centralized booking register." },
      { title: "Margin Protection", desc: "Instantly adjust retail pricing based on ingredient wholesale price fluctuations." }
    ]
  },
  retail: {
    id: "retail",
    title: "Retail Shop Billing Software",
    category: "Billing Software",
    description: "Complete retail billing, barcode scanning, purchase orders, and inventory cataloging system.",
    longDescription: "LEKA Retail Billing Software is built for supermarkets, boutique shops, and retail stores. Supporting high-speed barcode scanning, multiple registers synchronization, GST calculations, and comprehensive inventory management, it helps you manage thousands of SKUs easily.",
    iconName: "ShoppingCart",
    accentColor: "#2e86de",
    accentColorRgb: "46, 134, 222",
    features: [
      { title: "Barcode Scanner Sync", desc: "Compatible with laser barcode scanners for rapid product loading and instant checkout." },
      { title: "Multi-Register Control", desc: "Connect multiple cashier counters to a single cloud database with daily shift registers." },
      { title: "GST & Custom Taxation", desc: "Auto-calculate SGST, CGST, and IGST based on HSN/SAC codes of products." },
      { title: "Reorder Trigger Alerts", desc: "Set minimum threshold levels for items to trigger automatic wholesale purchase orders." }
    ],
    benefits: [
      { title: "Zero Billing Lag", desc: "Fast scanner lookup lets cashiers process large volumes of customer shopping baskets." },
      { title: "Accurate Stock Auditing", desc: "Reconcile physical store stocks with digital counts to discover discrepancies." },
      { title: "Flexible Payments", desc: "Accept UPI, credit cards, cash, and digital wallets, tracking all split payments in reports." }
    ]
  },
  restaurants: {
    id: "restaurants",
    title: "Restaurant Billing Software",
    category: "Billing Software",
    description: "Restaurant POS featuring KOT routing, menu category customizer, and tableside billing apps.",
    longDescription: "LEKA Restaurant Billing Software offers a full-featured POS for fine dining, QSR, and bars. It routes Kitchen Order Tickets (KOT) directly to kitchen screens, manages table reservations, and allows waiters to take orders on mobile tablets.",
    iconName: "Utensils",
    accentColor: "#10ac84",
    accentColorRgb: "16, 172, 132",
    features: [
      { title: "Instant KOT Routing", desc: "Orders taken at tables are instantly sent to the kitchen printer or monitor screen." },
      { title: "Waiter Tablet Ordering", desc: "Equip waitstaff with mobile apps to log orders at the table, reducing service delays." },
      { title: "Menu & Add-on Manager", desc: "Easily configure extra modifiers, item variants, and seasonal menu items." },
      { title: "Table Split & Merge", desc: "Manage billing for groups by splitting receipts or combining tables on the fly." }
    ],
    benefits: [
      { title: "Kitchen Coordination", desc: "Eliminate miscommunicated orders by printing clear tickets directly in the kitchen." },
      { title: "Higher Table Turnover", desc: "Speed up table clearing and check settlement with fast electronic payments." },
      { title: "Home Delivery Modules", desc: "Manage phone orders, route delivery riders, and log aggregator sales." }
    ]
  },
  hotels: {
    id: "hotels",
    title: "Hotel Booking & Billing Software",
    category: "Billing Software",
    description: "Hotel administration POS integrating front-desk reservation, room service orders, and final checkout.",
    longDescription: "LEKA Hotel Management & Billing Software is an all-in-one PMS for boutique hotels, motels, and guest houses. It covers check-in check-out guest logs, room assignment, housekeeping scheduling, and combines room charges with dining tabs on checkout.",
    iconName: "Building",
    accentColor: "#9b59b6",
    accentColorRgb: "155, 89, 182",
    features: [
      { title: "Unified Guest Folio", desc: "Consolidates room rent, dining orders, laundry, and spa charges into a single checkout invoice." },
      { title: "Reservation Calendar", desc: "Interactive grid showing active reservations, check-ins, and departures." },
      { title: "Housekeeping Scheduler", desc: "Real-time room status update (Dirty, Cleaning, Ready) directly accessible by staff." },
      { title: "Advance Booking Ledger", desc: "Track advance deposits, cancellation fees, and booking source channels." }
    ],
    benefits: [
      { title: "No Disputed Charges", desc: "Every service order signed by the guest is automatically linked to their room number." },
      { title: "Maximized Occupancy", desc: "Visual color-coded grid prevents double bookings and highlights clean rooms." },
      { title: "Fast Guest Checkout", desc: "Generate complete billing details with custom taxes in under a minute." }
    ]
  },
  tiffin: {
    id: "tiffin",
    title: "Tiffin Shop Billing Software",
    category: "Billing Software",
    description: "Tiffin service order tracking, monthly subscriptions, and delivery card management.",
    longDescription: "LEKA Tiffin Shop Billing Software is designed for home kitchens and commercial meal delivery services. It simplifies subscriber tracking, logs daily deliveries, manages customer advances, and keeps track of monthly subscription calendars.",
    iconName: "Package",
    accentColor: "#ee5253",
    accentColorRgb: "238, 82, 83",
    features: [
      { title: "Monthly Subscription Planner", desc: "Set up recurring meal plans (Breakfast, Lunch, Dinner) for daily deliveries." },
      { title: "Delivery Log Sheets", desc: "Generate daily routes and checkbox lists for delivery boys to mark drop-offs." },
      { title: "Skip Meal Calendar", desc: "Allows customers to freeze plans for specific days, adjusting billing dates automatically." },
      { title: "Advance Payment Ledger", desc: "Track prepayments, balance credits, and monthly billing cycles." }
    ],
    benefits: [
      { title: "Automated Dispatch Count", desc: "Know exactly how many meals to cook each morning based on active subscription settings." },
      { title: "Accurate Billing Credits", desc: "Zero disputes about missed meals since active skip dates are automatically computed." },
      { title: "WhatsApp Invoice Alerts", desc: "Send monthly statements and billing receipts directly to customers via messaging." }
    ]
  },
  "staying-hotels": {
    id: "staying-hotels",
    title: "Staying Hotels Billing Software",
    category: "Billing Software",
    description: "Dedicated billing POS for resorts, lodging houses, and long-stay hostels.",
    longDescription: "LEKA Staying Hotels POS is customized for extended-stay lodging, resorts, and hostels. It manages long-stay discounts, guest check-ins, inventory of room amenities, and generates invoices based on flexible daily/hourly tariff calculations.",
    iconName: "Bed",
    accentColor: "#0abde3",
    accentColorRgb: "10, 189, 227",
    features: [
      { title: "Flexible Tariff Engine", desc: "Configure tariffs dynamically by day, hour, or customized monthly stay packages." },
      { title: "ID Scanner Integration", desc: "Store national identity documents (Aadhaar, Passport) directly inside the guest record." },
      { title: "Extra Bedding Charges", desc: "Track supplementary items, guest count charges, and amenity requests." },
      { title: "Shift Settlement POS", desc: "Track front-desk cash collections when receptionist shifts rotate." }
    ],
    benefits: [
      { title: "Operational Compliance", desc: "Maintains required guest registers and identity records in database formats." },
      { title: "Revenue Security", desc: "Strict tracking of room occupancy prevents receptionists from renting rooms off-the-books." },
      { title: "Bespoke Tariffs", desc: "Create special pricing rules for corporate guests, online agencies, or walk-ins." }
    ]
  }
};

export const solutionsData: Record<string, DetailRecord> = {
  school: {
    id: "school",
    title: "School Management System",
    category: "Management Software",
    description: "All-in-one administration software for student data, academic fee collection, exams, and teacher dashboards.",
    longDescription: "LEKA School Management System is a comprehensive ERP for primary and secondary schools. It automates administrative tasks, organizes online fee gates, manages student attendance, prints report cards, and provides a portal for parents.",
    iconName: "GraduationCap",
    accentColor: "#2e86de",
    accentColorRgb: "46, 134, 222",
    features: [
      { title: "Online Fee Collection", desc: "Send automated alerts for tuition fees, generate digital receipts, and support online payments." },
      { title: "Attendance & ID Tracking", desc: "Record daily student presence via manual entries, RFIDs, or biometric devices." },
      { title: "Gradebook & Report Cards", desc: "Calculate exam scores, compute ranking percentages, and print cards based on board standards." },
      { title: "Parent-Teacher Portal", desc: "Interactive mobile web screen showing homework, attendance reports, and school schedules." }
    ],
    benefits: [
      { title: "Administrative Efficiency", desc: "Reduces school office paperwork by migrating student folders to secure servers." },
      { title: "Improved Fee Recovery", desc: "Automated SMS/Email fee reminders help schools secure pending dues on time." },
      { title: "Transparent Monitoring", desc: "Enables parents to track their child's daily progress and academic calendar online." }
    ]
  },
  college: {
    id: "college",
    title: "College Management System",
    category: "Management Software",
    description: "ERP for colleges and higher education: semester timetables, admissions, faculty records, and library databases.",
    longDescription: "LEKA College Management System supports universities and technical institutes. It manages semester courses, student enrollment registries, professor schedules, library inventories, hostel rooms, and campus placement details.",
    iconName: "BookOpen",
    accentColor: "#fd79a8",
    accentColorRgb: "253, 121, 168",
    features: [
      { title: "Semester Course Manager", desc: "Organize course options, credit hours, classroom allocations, and faculty timetables." },
      { title: "Admissions Workflow", desc: "Process applications, manage seat quotas, verify documents, and assign roll numbers." },
      { title: "Library Inventory POS", desc: "Catalog books using barcodes, track due dates, issue return receipts, and manage library fines." },
      { title: "Hostel & Room Booking", desc: "Manage student room allocations, dining halls, and hostel fee bills." }
    ],
    benefits: [
      { title: "Conflict-Free Schedules", desc: "Scheduling tools prevent room overbooking and class clashes for professors." },
      { title: "Digital Admissions", desc: "Speeds up student onboarding during admission seasons with online document logs." },
      { title: "Library Accountability", desc: "Automated notification systems remind students of overdue textbooks." }
    ]
  },
  pharmacy: {
    id: "pharmacy",
    title: "Pharmacy Management System",
    category: "Management Software",
    description: "Pharmacy POS with barcode lookup, drug batch tracking, expiry checks, and doctor prescription integration.",
    longDescription: "LEKA Pharmacy Management Software keeps track of retail drug inventories. It monitors pharmaceutical batch codes, calculates tax margins, alerts staff of expiring drugs, and logs customer purchase logs.",
    iconName: "Pill",
    accentColor: "#e056fd",
    accentColorRgb: "224, 86, 253",
    features: [
      { title: "Batch & Expiry Monitor", desc: "Organize medicines by batch numbers and trigger color-coded alerts on expiring shelves." },
      { title: "Drug Category Index", desc: "Index medicines by chemical salts and suggest alternative generics when brands are out of stock." },
      { title: "Prescription Scan POS", desc: "Attach scanned prescriptions directly to schedule H/H1 drug bills for legal compliance." },
      { title: "Narcotic Ledger Audit", desc: "Dedicated log to track transactions and stock balances of controlled substances." }
    ],
    benefits: [
      { title: "Legal Safety Guard", desc: "Helps you comply with state drug administration rules by maintaining digital logs." },
      { title: "No Dead Stock", desc: "Sell batch items before expiry dates arrive with first-expiry-first-out (FEFO) rules." },
      { title: "Instant Drug Finding", desc: "Search function tells you the exact rack and shelf location of any medicine." }
    ]
  },
  hospital: {
    id: "hospital",
    title: "Hospital Management System",
    category: "Management Software",
    description: "Clinical administration suite: doctor consult scheduling, patient OPD/IPD billing, and ward ward allocation.",
    longDescription: "LEKA Hospital Management System is a clinical information ERP connecting front desk, doctor consult rooms, laboratories, and billing. It records Electronic Medical Records (EMR), tracks bed vacancies, and prints itemized surgery bills.",
    iconName: "Activity",
    accentColor: "#10ac84",
    accentColorRgb: "16, 172, 132",
    features: [
      { title: "Doctor Appointment POS", desc: "Schedule clinic consult slots, manage OPD patient queues, and send SMS alerts." },
      { title: "IPD Bed Allocation Grid", desc: "Visual map of wards and beds (ICU, Private, General) to manage patient check-in." },
      { title: "Electronic Health Folder (EMR)", desc: "Secure digital folder to store patient vitals, diagnosis logs, and lab reports." },
      { title: "Itemized Hospital Billing", desc: "Combines lab fees, nursing costs, doctor consults, and surgery expenses into final bills." }
    ],
    benefits: [
      { title: "Better Patient Care", desc: "Centralized EMR gives doctor instant access to historical vitals and allergy records." },
      { title: "Accurate Clinical Billing", desc: "Ensures every laboratory test or disposable item is correctly charged without leaks." },
      { title: "Dynamic Bed Management", desc: "Know room availability at a glance to manage emergency admissions." }
    ]
  },
  stock: {
    id: "stock",
    title: "Stock Management System",
    category: "Management Software",
    description: "Warehouse inventory ERP: multi-location warehouse transfer, stock audit adjustment, and supplier purchase sheets.",
    longDescription: "LEKA Stock Management System is built for wholesalers, distributors, and warehouses. It provides complete control over stock movements, manages product variations, coordinates multi-warehouse transfers, and logs vendor histories.",
    iconName: "Layers",
    accentColor: "#f9ca24",
    accentColorRgb: "249, 202, 36",
    features: [
      { title: "Multi-Warehouse Sync", desc: "Track stock levels across multiple physical godowns and log transfer orders." },
      { title: "Physical Stock Auditing", desc: "Input physical counts to generate automated stock adjustments and tally discrepancies." },
      { title: "Barcode Label Printer", desc: "Generate and print custom barcode stickers for unlabeled items." },
      { title: "Supplier Purchase Sheets", desc: "Create purchase bills, record supplier payments, and track pending credits." }
    ],
    benefits: [
      { title: "Zero Stockouts", desc: "Automated trigger points alert you to order replacement goods before items run out." },
      { title: "Prevent Inventory Loss", desc: "Granular logs track exactly which employee checked stock in or out." },
      { title: "Accurate Valuation", desc: "Computes asset value in real-time using FIFO, LIFO, or Weighted Average Cost methods." }
    ]
  },
  "custom-software": {
    id: "custom-software",
    title: "Custom Software Development",
    category: "Custom Build",
    description: "Bespoke application development tailored specifically for your company's operational processes.",
    longDescription: "LEKA Custom Software Development provides tailored web and mobile applications designed to fit your unique business operations. From custom internal tools and business databases to specialized APIs, we build secure, scalable solutions from scratch.",
    iconName: "Code",
    accentColor: "#5f27cd",
    accentColorRgb: "95, 39, 205",
    features: [
      { title: "Bespoke Database Design", desc: "We structure databases built specifically around your tables, relations, and operations." },
      { title: "Tailored Admin Dashboards", desc: "Interactive dashboards showing only the charts, logs, and controls your team needs." },
      { title: "Legacy System Integrations", desc: "Connect new modules with existing legacy applications, ERPs, or hardware API ports." },
      { title: "Rigorous Code Testing", desc: "Full lifecycle support including quality checks, vulnerability tests, and deployment assistance." }
    ],
    benefits: [
      { title: "Built Around Your Flow", desc: "No need to adapt your business to generic retail software; we build tools that match your team's exact workflow." },
      { title: "Full Code Ownership", desc: "You maintain control over your database schemas, internal code deployments, and scaling plans." },
      { title: "Infinite Scalability", desc: "Designed on modern serverless or cloud frameworks that grow dynamically as your operations expand." }
    ]
  }
};
