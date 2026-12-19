// =============================================
// HYPER INFOSOFT — Products / ERP Modules Data
// =============================================

export const erpModules = [
  { id: 'sales', title: 'Sales Management', icon: '📈', color: '#1a56db', colorBg: '#dbeafe', desc: 'End-to-end sales cycle from quotation to invoice and payment collection.' },
  { id: 'purchase', title: 'Purchase Management', icon: '🛒', color: '#057a55', colorBg: '#def7ec', desc: 'Supplier management, purchase orders, GRN, and bill processing.' },
  { id: 'inventory', title: 'Inventory Management', icon: '📦', color: '#c27803', colorBg: '#fdf6b2', desc: 'Real-time stock tracking with multi-location and multi-warehouse support.' },
  { id: 'manufacturing', title: 'Manufacturing Management', icon: '🏭', color: '#e02424', colorBg: '#fee2e2', desc: 'Production orders, BOM, shop floor tracking, and material consumption.' },
  { id: 'finance', title: 'Finance & Accounting', icon: '💰', color: '#7c3aed', colorBg: '#ede9fe', desc: 'General ledger, accounts receivable/payable, bank reconciliation, P&L.' },
  { id: 'hrms', title: 'HR Management', icon: '👥', color: '#0f766e', colorBg: '#ccfbf1', desc: 'Employee records, recruitment, performance management, and HR reports.' },
  { id: 'payroll', title: 'Payroll Management', icon: '💵', color: '#f97316', colorBg: '#ffedd5', desc: 'Salary processing, EPF, ESI, TDS deductions, and payslip generation.' },
  { id: 'attendance', title: 'Attendance Management', icon: '🕐', color: '#0ea5e9', colorBg: '#e0f2fe', desc: 'Biometric integration, leave management, and attendance reports.' },
  { id: 'crm', title: 'CRM Module', icon: '🤝', color: '#1a56db', colorBg: '#dbeafe', desc: 'Lead management, customer interactions, follow-ups, and sales pipeline.' },
  { id: 'project', title: 'Project Management', icon: '📋', color: '#7c3aed', colorBg: '#ede9fe', desc: 'Gantt charts, task assignment, timesheets, and project cost tracking.' },
  { id: 'asset', title: 'Asset Management', icon: '🏢', color: '#057a55', colorBg: '#def7ec', desc: 'Fixed asset register, depreciation, maintenance scheduling, and disposal.' },
  { id: 'quality', title: 'Quality Control', icon: '✅', color: '#0f766e', colorBg: '#ccfbf1', desc: 'Inspection checklists, non-conformance reports, and quality dashboards.' },
  { id: 'bi', title: 'Business Intelligence', icon: '📊', color: '#e02424', colorBg: '#fee2e2', desc: 'Executive dashboards, custom reports, KPI tracking, and data analytics.' },
  { id: 'workflow', title: 'Workflow Automation', icon: '⚙️', color: '#c27803', colorBg: '#fdf6b2', desc: 'Configurable approval workflows, notifications, and process automation.' },
  { id: 'vendor', title: 'Vendor Management', icon: '🏪', color: '#f97316', colorBg: '#ffedd5', desc: 'Vendor registration, performance tracking, payment terms, and ratings.' },
  { id: 'document', title: 'Document Management', icon: '📁', color: '#0ea5e9', colorBg: '#e0f2fe', desc: 'Digital document storage, version control, and access management.' },
  { id: 'barcode', title: 'Barcode & Label Printing', icon: '📊', color: '#1a56db', colorBg: '#dbeafe', desc: 'Generate and print barcodes, QR codes, and shipping labels.' },
  { id: 'gst', title: 'GST & Compliance', icon: '📑', color: '#057a55', colorBg: '#def7ec', desc: 'GST-compliant billing, GSTR filing, e-invoicing, and tax reports.' },
  { id: 'warehouse', title: 'Warehouse Management', icon: '🏗️', color: '#7c3aed', colorBg: '#ede9fe', desc: 'Bin locations, pick/pack/ship, warehouse transfers, and cycle counts.' },
  { id: 'pos', title: 'Point of Sale (POS)', icon: '🖥️', color: '#e02424', colorBg: '#fee2e2', desc: 'Fast POS billing, payment collection, cash drawer, and daily reports.' },
  { id: 'customer-support', title: 'Customer Support', icon: '🎧', color: '#f97316', colorBg: '#ffedd5', desc: 'Ticket management, SLA tracking, and customer satisfaction ratings.' },
  { id: 'reports', title: 'Reporting Dashboard', icon: '📈', color: '#0ea5e9', colorBg: '#e0f2fe', desc: '150+ built-in reports covering all business functions and KPIs.' },
];

export const products = [
  {
    id: 'his-simple-erp-garment',
    name: 'Hisoft Garment Simple ERP',
    tagline: 'Type : Desktop / ERP Application',
    icon: '👗',
    color: '#1a56db',
    badge: 'Most Popular',
    description: 'This software is a vast and unique product available in the current market leaving many of the similar applications having many features accounting, inventory, billing, barcode, management etc. This software can manage most versatile garment and fabric industries in a very generous manner.',
    keyFeatures: [
      'Management of Accounts',
      'Management of Invoices',
      'Purchase & Sales Management',
      'Stock Management',
      'Stock Analysis',
      'Key Reports',
      'Customer & Dealer Handling',
      'Easy Management through Barcodes',
      "Taxation Management (C'Form, Vat & Excise)"
    ],
    benefits: [
      'Rapid growth through key management features',
      'Study keeping the tracks on accounts, stock, customer/retailers, Dealer/Agent',
      'Saving enormous time and cost through various simplified modules',
      'Fast Inventory and Accounting',
      'Barcode-based stock handling',
      'Clear reports for better decisions',
      'Smooth billing and invoicing',
      'Built for garment and fabric industries'
    ],
    detailedModules: [
      {
        title: 'Module A: Sales Billing',
        items: ['Customer', 'Item', 'Sales Invoice', 'Sale Goods Return', 'Sales Register', 'Item Wise Sales', 'Month Wise Sales', 'Tax Report']
      },
      {
        title: 'Module B: Purchase/Stock In',
        items: ['Purchase/Stock In Entry', 'Stock Report', 'Item Wise Purchase', 'Monthly Purchase']
      },
      {
        title: 'Module C: BARCODE',
        items: ['Barcode Generation', 'Barcode Reading', 'Stock Report with Barcode & Item']
      },
      {
        title: 'Module D: Accounting',
        items: ['Payment To Vendors', 'Expenses Entry', 'Other Income Entry', 'Cash Book', 'Ledger', 'Trail Balance', 'Bank Accounts', 'Profit & Loss', 'Balance Sheet']
      },
      {
        title: 'Module E: Manufacturing',
        items: ["Worker's Rate", 'Pending Jobs at various Stages Due', 'Manufacturing Costing', 'Monthly Production', 'Stocks at various Stages', "Worker's Efficiency Report", 'Depreciation/Wastages At various Stages']
      },
      {
        title: 'Module G: Android Application',
        items: ['Android Application for field sales and reporting']
      }
    ],
    modules: ['Sales', 'Purchase', 'Inventory', 'Manufacturing', 'Barcode', 'Finance', 'GST Billing', 'Reports'],
    industries: ['Garment Manufacturing', 'Textile'],
    clients: 35,
  },
  {
    id: 'his-simple-erp-pharma',
    name: 'Hisoft pharmaceutical Simple ERP',
    tagline: 'Platform : Billing, Accounting & Management Application',
    icon: '💊',
    color: '#057a55',
    description: 'Simple yet sophisticated, Hisoft pharmaceutical Simple ERP is a versatile software solution that cuts down Reports generation time and increases quality & accuracy of the information. Margin on Item(s) / Customer(s), Sales Invoice, Party Ledger, Batch-wise Stock Position Report, Sales Analysis Report, Customer / Supplier Enquiry, Debit Note, Credit Note etc. can be generated AT THE PRESS OF A KEY. Hisoft pharmaceutical Simple ERP has special features like Enquiry, Zooming and Analysis with full security features.\n\nThese reports can either be viewed on Screen or printed or exported.\n\nHisoft pharmaceutical Simple ERP can generate instant up-to-date Balance Sheet, Profit & Loss Statements, Ledgers and information on Batch-wise Stock Position, Area-wise or Collection-boy-wise Outstanding Statements and many more. All these will lead to full utilization of manpower, and enhances business.',
    keyFeatures: [
      'Management of Accounts',
      'Margin on Item(s) / Customer(s)',
      'Enquiry, Zooming and Analysis with full security features'
    ],
    benefits: [
      'Rapid growth through key management features',
      'Cuts down Reports generation time',
      'Increases quality & accuracy of the information',
      'Full utilization of manpower, and enhances business'
    ],
    modules: ['Inventory', 'Batch Management', 'Expiry Tracking', 'Billing', 'GST', 'Reports', 'Distributor Portal'],
    industries: ['Pharmaceuticals', 'Medicine Distribution'],
    clients: 28,
  },
  {
    id: 'his-transport',
    name: 'Hisoft Logistics & Transportation Simple ERP',
    tagline: 'Type : ERP Application | Platform : desktop Application',
    icon: '🚛',
    color: '#c27803',
    description: "As markets expand globally and supply chain velocity and complexity increases, you must leverage and optimize your company's transportation management competitively. You must sense changes and react appropriately in real time to network events, while improving visibility and responsiveness.\n\nTransportation management helps you calculate and settle freight costs based on actual shipments and current freight rates, and use this information to verify invoices sent from carriers or from self-billing transportation service providers.",
    keyFeatures: [
      'Management of Accounts',
      'Keep Track of booked document',
      'Contract Based Billing',
      'Pending Transactions List',
      'Stock positions for each branch',
      'Automatic Topay/Paid/T.B.B. Accounting as per transactions entry',
      'Delivery Receipt Entry as per cash/credit',
      'Non-duplicate challan payment check at time Hire-payment Entry',
      'Auto TDS management in absence of PAN no of vehicle owner',
      'Service Tax monthly and Half Yearly reporting',
      'Lorry Receipt Wise Costing',
      'Vehicle wise costing'
    ],
    benefits: [
      'Rapid growth through key management features'
    ],
    modules: ['Vehicle Management', 'Driver Management', 'Trip Tracking', 'Freight Billing', 'Fuel Tracking', 'Maintenance'],
    industries: ['Transport', 'Logistics', 'Fleet Management'],
    clients: 18,
  },
  {
    id: 'his-restaurant',
    name: 'Hisoft Restaurant Simple ERP',
    tagline: 'Type : ERP Application | Platform : desktop Application',
    icon: '🍽️',
    color: '#7c3aed',
    description: 'An applications which delivers complete oriental management of any small to big Restaurant making them to easily manage their many routine task more easily while keeping track of their records for complete analysis of the Restaurant popularity, growth, most popular product/item (Product Indexing) and many more features required while maintaining a Restaurant.\n\nThis software is a ready to use software for fine dine Restaurant, take away and quick service Restaurant, bar, clubs and disco. It is accredited by successful owners and managers of profitable Restaurant and bars.\n\nServe more customers and keep them happy too with Hisoft Restaurant Simple ERP most innovative single order on multiple KOT and BOT print channel functionality. Visually graphical layout of floor plan, your manager can check and update current status of every table and other activities preformed in house. Easily manage weekend rush using powerful Reservation system.',
    keyFeatures: [
      'Management of Accounts',
      'Order Booking',
      'KOT entry',
      'Sales & Billing',
      'Purchase',
      'Department Wise Consumption',
      'Department Wise Sales',
      'Accounting',
      'Stock Management',
      "User defined Menu and Modifier with Today's Special",
      'Reorder, move table and move items',
      'Tip accounting and Reservation system',
      'Manage stock of premium liquor',
      'Graphical Layout of Restaurant Tables',
      'Analysis reports with Graphs and Pivot',
      'Strict control on raw material supply and payment',
      'Food Costing and Menu Engineering',
      'Rate Contract / Price List for monthly supplies',
      'Improved service and Reduced labor costs'
    ],
    benefits: [
      'Smart management features for any Restaurant',
      'Most versatile and dynamic reporting tools',
      'Easy billing',
      'Cost effective',
      'Keen knowledge and analysis report for individual employee through various ranking factors.',
      'Provide information about wastages to avoid it.'
    ],
    modules: ['Table Management', 'KOT', 'Billing', 'Recipe Management', 'Inventory', 'Staff Management'],
    industries: ['Restaurant', 'Café', 'Food Court', 'Catering'],
    clients: 15,
  },
  {
    id: 'his-travel',
    name: 'Hisoft Travel Simple ERP',
    tagline: 'Type : ERP Application | Platform : Billing, Accounting & Customer Care System',
    icon: '✈️',
    color: '#0ea5e9',
    description: 'Hisoft Travel Simple ERP is based on a simple principle which is to enable our customers to sell everything and anything related to travel. Our core product categories include Hotel, Air, Apartment, Villa, Car higher, City Tours and Package. Want to sell a chocolates or Flowers to welcome a guest upon their arrival? Client wants snowboard while purchasing a ski vacation to Whistler? How about a travel guide for first time travelers to India? Hisoft Travel Simple ERP can make it all feasible.\n\nWithin each product category let your customer can mark the preferred service provider. Client partners with companies that provide great value in their offering and who more importantly allow their customers to benefit greatly in the sale of their offerings. Hisoft Travel Simple ERP empowers your employees to directly negotiate with customers and convert the quotation booking in to directly booking. Customers who currently use our Hisoft Travel Simple ERP have the option of distributing their rooms through the network as an additional distribution channel. This means more visibility of your offering and the ability to network and negotiate with our partners.\n\nHisoft Travel Simple ERP configurability around managing providers allows for agencies to target specific providers to a geographic region, country and even city. This saves unnecessary overhead if you are working with a provider that only caters to a specific region of the world.',
    keyFeatures: [
      'Management of Accounts'
    ],
    benefits: [
      'Rapid growth through key management features'
    ],
    modules: ['Booking Management', 'Provider Management', 'Quotation', 'Invoicing'],
    industries: ['Travel', 'Tourism', 'Agencies'],
    clients: 12,
  },
  {
    id: 'his-cab',
    name: 'Hisoft CAB Simple ERP',
    tagline: 'Type : ERP Application | Platform : desktop Application',
    icon: '🚖',
    color: '#f97316',
    description: "Over the past few years, the Cab taxi concept has made travel simple, secure and stylish. Hisoft Cab Simple ERP gives you a bird's eye view of every vehicle in your fleet all of the time. We send SMS alerts and run reports to monitor fuel use, excessive idling, route deviation, and unauthorized usage. Respond confidently to customer service calls with accurate location and the nearest vehicle on the road.",
    keyFeatures: [
      'Viewed/Controlled from anywhere using Internet',
      'Bookings Module',
      'Customer Information',
      'Advance Bookings',
      'Return Journey Bookings',
      'Packages Bookings',
      'Dispatch Module',
      'Vehicle Information',
      'Update Vehicle Status in 10 Sec',
      'Vehicle Registration',
      'Driver Information',
      'View Vehicles on Map with Status like Vacant/Hired/Stop/On/Ignition/Inactive',
      'GEO Fencing',
      'Expected time to Reach to destination',
      'Vehicle Map History of Last 7 Days with Starting And Ending Points',
      'Billing Module',
      'Meter & GPS System Time Tuning',
      'Reports by car, driver and account number',
      'Street Look up',
      'Allocation of cars',
      'Auto email and SMS to customer',
      'Vehicle Maintenance Records',
      'Expenses Module',
      'Complaint Management',
      'Lost Consignments Search',
      'Last 7 Days Collection Details',
      'Sophisticated Archiving of bookings',
      'Export Data to Excel, PDF',
      'Call Recording',
      'Live Plotting On Map With Real Time Update',
      'Login From AnyWhere To Monitor The Movements',
      'Route PlayBack During the Specified Timing',
      'Speed Indication',
      'Various detailed Reports ,Vehicle Status Report ,Idle Time/Download report ,Distance Report, Speed Report , Stoppage Report,Tracking Time Report ,Speed Violation Report',
      'Alerts',
      'GEO-Fence Violation',
      'Over Speed Low battery',
      'Ignition On, Ignition Off',
      'Start/Stop Event Of the Vehicle'
    ],
    benefits: [
      'Fare Updates: Passes the fare of completed trips through to HisoftCabPro, so that the exact amount of the trip fare is automatically inserted into the completed trip record.',
      'Credit Card Processing: If your taxi is equipped with our MDT system, then credit cards may be authorized automatically, and inserted into the trip billing record.',
      'Flag On/Off: When the Taxi Meter is turned on (Flag Down) or off, the trip record on the Dispatch Screen is marked as LOADED or COMPLETE. This feature prevents the driver from picking up passengers without advising Dispatch.',
      'Receipt Printed: A small Bluetooth printer is part of this inexpensive package. Passengers get a printout of their fares – and they can get the taxi fare reimbursed by their companies easily.',
      "Mobile Data Terminal (add-on feature): MDT's allow the driver to update their current trip status on a real-time basis, e.g. Accept, Reject, Load, Complete, etc. When any of the status keys are activated the message is automatically displayed and transmitted to the base dispatcher using the wireless communications system."
    ],
    modules: ['Booking Management', 'Driver Allocation', 'Trip Tracking', 'Fare Calculation', 'Billing', 'Reports'],
    industries: ['Cab Services', 'Taxi', 'Tour Operators'],
    clients: 6,
  },
  {
    id: 'his-retail',
    name: 'HiSoft Retail & Distribution',
    tagline: 'Multi-branch POS & Distribution Management',
    icon: '🏪',
    color: '#0ea5e9',
    description: 'Retail and distribution management for single and multi-branch businesses. Covers POS billing, inventory management, supplier orders, and detailed analytics.',
    modules: ['POS Billing', 'Multi-branch Inventory', 'Purchase Orders', 'Customer Management', 'Loyalty Program', 'Reports'],
    industries: ['Retail', 'Wholesale', 'Distribution'],
    clients: 42,
  },
  {
    id: 'his-courier',
    name: 'Hisoft Courier Application',
    tagline: 'Type : Management Application | Platform : desktop Application',
    icon: '📦',
    color: '#057a55',
    description: "Courier Management System is unique software for the organization who manages no of couriers for distribution with their bulk document. Courier management System that allow for the management of delivery process as well as for advanced communications between shippers, carriers and agents. Courier Management System provides all the record keeping works to be done automatically with small knowledge of computers.",
    keyFeatures: [
      'Keep Track of document movement & POD',
      'Billing as per contract',
      'Management of Accounts',
      'Bills Outstanding List',
      'Keep Scanned copy of POD for fast reference.',
      'Bill Wise as well as on account receipt pattern',
      'Periodic Ledger, Trial-Balance, P&L and Balance-Sheet Reports',
      'Sales & Expenses Analysis reports'
    ],
    benefits: [
      'Rapid growth through key management features',
      'Easy and user friendly entry system',
      'Fast manifest preparation',
      'Fast Billing'
    ],
    modules: ['Warehouse', 'Billing', 'Document Management', 'Reports'],
    industries: ['Courier', 'Logistics', 'Delivery'],
    clients: 14,
  },
  {
    id: 'his-projects',
    name: 'Hisoft Projects Application',
    tagline: 'Type : Management Application | Platform : desktop Application',
    icon: '📋',
    color: '#1a56db',
    description: "At first, Projects management software offered a way for individuals to create an electronic database of customers and business contacts. But as companies searched for ways to consolidate, streamline, and share customer information, so too the power of client management software tools grew.\n\nToday, any business can boost productivity and lower costs by managing all this information on a single, integrated platform rather than relying on a proliferation of client management software tools with different data collection schemes.",
    keyFeatures: [
      'Management of Accounts'
    ],
    benefits: [
      'Rapid growth through key management features'
    ],
    modules: ['Project', 'CRM', 'Reports'],
    industries: ['Business', 'Agencies', 'Corporate'],
    clients: 20,
  },
  {
    id: 'his-barcode',
    name: 'Hisoft Barcode System',
    tagline: 'Type : Management Application | Platform : desktop Application',
    icon: '📊',
    color: '#7c3aed',
    description: "We have been providing our clients first class bar code system building in various aspects, such as IC card identification system, MES quality traceability system for electron manufactory, foodstuff safety following up system, warehouse or samples management system etc. No matter be a independent part of the ERP system or integrating to ERP system, your request is our foundation...",
    keyFeatures: [
      'Management of Accounts'
    ],
    benefits: [
      'Rapid growth through key management features'
    ],
    modules: ['Barcode', 'Warehouse', 'Inventory'],
    industries: ['Manufacturing', 'Warehouse', 'Retail'],
    clients: 30,
  },
  {
    id: 'his-gst-accounting',
    name: 'Hisoft GST & Financial Accounting',
    tagline: 'Type : Accounting & Tax Platform | Multi-Company Billing',
    icon: '📑',
    color: '#057a55',
    description: 'Complete accounting, GST returns, e-way bill generation, bank reconciliation, and financial audit solution for businesses of all sizes. Eliminates manual bookkeeping errors and keeps your company 100% tax compliant with automated GSTR-1, GSTR-3B, and Balance Sheet generation.',
    keyFeatures: [
      'Multi-firm & Multi-branch General Ledger',
      'One-click GSTR-1, GSTR-3B & GSTR-9 Filing Export',
      'Real-time Bank Reconciliation & Cash Flow Tracking',
      'Automated E-Invoicing & E-Way Bill Integration',
      'Instant Profit & Loss and Balance Sheet Statements',
      'Comprehensive Accounts Receivable & Payable Aging'
    ],
    benefits: [
      'Zero manual errors in tax computation',
      'Instant access to financial health anytime anywhere',
      'Significant time saved during audit and tax filings'
    ],
    modules: ['Finance & Accounting', 'GST & Compliance', 'Sales Management', 'Reporting Dashboard', 'Workflow Automation'],
    industries: ['Trading', 'Manufacturing', 'Services', 'Retail'],
    clients: 65,
  },
  {
    id: 'his-crm-tools',
    name: 'Hisoft CRM & Sales Pipeline Suite',
    tagline: 'Type : CRM & Customer Lifecycle Platform',
    icon: '🤝',
    color: '#1a56db',
    description: 'Empower your sales and customer success teams with automated lead tracking, deal pipelines, instant quotation generation, WhatsApp/Email communication triggers, and scheduled follow-ups.',
    keyFeatures: [
      '360° Lead & Customer Contact Management',
      'Visual Deal Pipeline with Stage Tracking',
      'One-click WhatsApp & Email Quotation Delivery',
      'Sales Team Activity Logs & Call Follow-up Reminders',
      'Conversion Analytics & Performance Metrics'
    ],
    benefits: [
      'Double your lead conversion speed',
      'Never miss a follow-up or renewal date',
      'Total visibility into team sales performance'
    ],
    modules: ['CRM Module', 'Sales Management', 'Customer Support', 'Reporting Dashboard'],
    industries: ['Real Estate', 'Consulting', 'Software', 'Services', 'Agencies'],
    clients: 48,
  },
  {
    id: 'his-fmcg-logistics',
    name: 'Hisoft FMCG & Supply Chain ERP',
    tagline: 'Type : Supply Chain & FMCG Distribution ERP',
    icon: '📦',
    color: '#d97706',
    description: 'Specialized FMCG distribution and supply chain platform designed for fast-moving inventory, secondary sales tracking, batch-wise expiry monitoring, van sales, and multi-depot inventory replenishment.',
    keyFeatures: [
      'Secondary Sales & Distributor Network Management',
      'Batch-wise Stock with Near-Expiry Alerts',
      'Van Sales Billing with Mobile Order Capture',
      'Multi-Depot Stock Transfers & Route Planning',
      'Scheme & Discount Promotion Engine'
    ],
    benefits: [
      'Eliminate product expiries and dead stock',
      'Accelerate order-to-delivery dispatch cycles',
      'Transparent tracking of distributor performance'
    ],
    modules: ['Inventory Management', 'Warehouse Management', 'Purchase Management', 'Sales Management', 'Reporting Dashboard'],
    industries: ['FMCG', 'Consumer Goods', 'Beverages', 'Food Distribution'],
    clients: 38,
  },
  {
    id: 'his-envelope-print',
    name: 'Hisoft Automated Envelope & Dispatch Print System',
    tagline: 'Type : Batch Printing & Dispatch Utility',
    icon: '✉️',
    color: '#7c3aed',
    description: 'High-speed batch envelope, address label, and barcode dispatch printing utility designed for courier logistics, corporate mailers, billing dispatches, and bulk correspondence.',
    keyFeatures: [
      'Batch Address Printing on All Standard Envelope Sizes',
      'Barcode & QR Code Printing for Tracking Slips',
      'Direct Excel / CSV Contact List Import',
      'Dispatch Manifest Generation & Tracking Log'
    ],
    benefits: [
      'Print thousands of envelopes within minutes',
      'Eliminate addressing mistakes and delivery returns',
      'Integrates directly with courier manifest systems'
    ],
    modules: ['Barcode & Label Printing', 'Document Management', 'Reporting Dashboard'],
    industries: ['Logistics', 'Publishing', 'Banking', 'Corporate Offices'],
    clients: 52,
  }
];

export default { erpModules, products };
