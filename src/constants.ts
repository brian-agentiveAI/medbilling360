import { Service, ClinicalFocusArea } from './types';

export const SERVICES: Service[] = [
  {
    id: 'charge-entry',
    title: 'Charge Entry',
    description: 'Accurate and timely entry of patient demographics and service information.',
    icon: 'FileText',
    features: [
      'Accurate capture of patient demographics',
      'Verification of insurance eligibility',
      'Error-free entry of procedure and diagnosis codes',
      'Real-time charge capture integration'
    ]
  },
  {
    id: 'payment-posting',
    title: 'Payment Posting',
    description: 'Efficient posting of payments and adjustments to patient accounts.',
    icon: 'CreditCard',
    features: [
      'Electronic and manual payment posting',
      'Reconciliation of payments with bank deposits',
      'Handling of adjustments and write-offs',
      'Tracking of patient copays and deductibles'
    ]
  },
  {
    id: 'denial-management',
    title: 'Denial Management',
    description: 'Proactive handling of claim denials to maximize reimbursement.',
    icon: 'ShieldX',
    features: [
      'Proactive identification of denial trends',
      'Root cause analysis of claim denials',
      'Preparation and submission of appeals',
      'Follow-up on denied claims until resolution'
    ]
  },
  {
    id: 'medical-coding',
    title: 'Medical Coding',
    description: 'Expert ICD-10 and CPT coding for accurate billing and compliance.',
    icon: 'Code',
    features: [
      'Certified medical coders ensuring compliance',
      'Adherence to ICD-10, CPT, and HCPCS standards',
      'Regular coding audits to maintain accuracy',
      'Optimization of coding for maximum reimbursement'
    ]
  },
  {
    id: 'ar-follow-up',
    title: 'Accounts Receivable Follow-up',
    description: 'Timely follow-up on aging claims to reduce AR days outstanding.',
    icon: 'Clock',
    features: [
      'Timely follow-up on aging claims',
      'Direct contact with insurance carriers',
      'Generating patient statements and payment plans',
      'Reduction of AR days outstanding'
    ]
  },
  {
    id: 'management-reporting',
    title: 'Management Reporting',
    description: 'Customizable financial and operational reports for informed decision-making.',
    icon: 'BarChart',
    features: [
      'Customizable financial and operational reports',
      'Key performance indicator (KPI) tracking',
      'Detailed insights into revenue cycle performance',
      'Executive summaries for informed decision-making'
    ]
  }
];

export const CLINICAL_FOCUS_AREAS: ClinicalFocusArea[] = [
  {
    id: 'allergy-immunology',
    name: 'Allergy and Immunology',
    description: 'Skin test bundling is a minefield. Payers limit how many allergens can be billed per visit, and the limits vary wildly — Medicare caps differ from UnitedHealthcare, which differ from BlueCross. One wrong unit count and the entire encounter gets denied.',
    details: ['Allergy testing (skin, blood)', 'Immunotherapy injections', 'Asthma management', 'Biologic treatments'],
    whyDifferent: [
      'CPT 95115 and 95117 cannot be billed on the same date of service.',
      'Serum preparation billing (CPT 95165) is a constant audit trigger.',
      'Modifier 25 misuse on same-day E/M + immunotherapy is the #1 denial trigger.',
      'Insurers now use AI to review allergy claims, requiring extreme documentation clarity.'
    ],
    whatGetsDenied: [
      'Same-day E/M + injection without modifier 25',
      'Exceeding payer-specific allergen test limits per visit',
      'Serum billing unit mismatches (component vs. per-dose vs. per-vial)',
      'Missing prior authorizations for patch testing and biologics'
    ],
    howWeSolveIt: 'Med Billing 360 maintains a real-time payer-specific policy matrix for allergen extract documentation and serum caps. We audit every E/M + injection encounter for Modifier 25 support before submission, ensuring your documentation distinguishes between services to prevent bundling.',
    ctaMetric: 'allergen extract reimbursement'
  },
  {
    id: 'ambulance-transportation',
    name: 'Ambulance Transportation',
    description: 'Medical necessity documentation is the #1 denial reason. Saying "patient weakness" in a Patient Care Report (PCR) isn\'t enough — payers need vitals, clinical narrative, and a clear explanation of why any other transport would endanger the patient.',
    details: ['Emergency transport', 'Non-emergency transport', 'Mileage tracking', 'Level of service (BLS, ALS)'],
    whyDifferent: [
      'Origin/destination modifiers are a frequent error source (H=Hospital, R=Residence, etc.).',
      'Mileage discrepancies between dispatch logs and billing claims cause audit flags.',
      'Level-of-service downgrades: Billing ALS when only BLS was documented.',
      'Non-emergency transport requires a Physician Certification Statement (PCS).'
    ],
    whatGetsDenied: [
      'Insufficient medical necessity narrative in PCR',
      'ALS billed when only BLS documented',
      'Mileage discrepancies or missing mileage codes',
      'Timely filing misses due to PCR completion delays'
    ],
    howWeSolveIt: 'We implement a rigorous PCR review process that flags insufficient medical necessity narratives before they reach the payer. Our team cross-references dispatch logs with odometer readings to ensure "loaded miles" are perfectly aligned, protecting you from ZIP code classification errors and mileage audits.',
    ctaMetric: 'PCR-to-claim turnaround time'
  },
  {
    id: 'ambulatory-surgical-centers',
    name: 'Ambulatory Surgical Centers',
    description: 'Facility vs. professional fee separation is the fundamental challenge. The ASC bills the facility fee, the surgeon bills the professional fee — but the ASC-approved procedure list determines what\'s even eligible for facility payment.',
    details: ['Facility fees', 'Professional fees', 'Implant billing', 'Anesthesia services'],
    whyDifferent: [
      'CMS maintains an ASC Covered Procedures List (CPL) that changes annually.',
      'Implant pass-through billing and device-intensive procedures require separate tracking.',
      'Multiple procedures in a single session require complex modifier stacking (50, 51).',
      'Packaging rules bundle many ancillary services (labs, drugs) into the facility payment.'
    ],
    whatGetsDenied: [
      'Procedure not on ASC-approved list',
      'Implant billing errors',
      'Incorrect modifier stacking for multiple procedures',
      'Separately billing packaged services'
    ],
    howWeSolveIt: 'Med Billing 360 manages the complex interplay between the ASC-CPL and your surgical schedule. We specialize in implant pass-through billing and device-intensive procedure tracking, ensuring that case costing accounts for every supply while adhering to strict packaging rules.',
    ctaMetric: 'implant pass-through recovery'
  },
  {
    id: 'anesthesiology',
    name: 'Anesthesiology',
    description: 'Anesthesia billing is fundamentally different: Payment = (Base Units + Time Units + Modifying Units) × Conversion Factor. Time tracking is everything — billing starts at preparation and ends when the provider is no longer in personal attendance.',
    details: ['Time units', 'Base units', 'Physical status modifiers', 'Pain management'],
    whyDifferent: [
      'Medicare calculates to one decimal (8.6 units) while commercials may round.',
      'The ASA Crosswalk maps surgical CPTs to anesthesia CPTs — mapping errors are top leaks.',
      'Medical direction vs. supervision modifiers (AA, QK, QX, QY, QZ) change payment by 50%.',
      'Physical status modifiers (P1-P6) add units for commercials but not Medicare.'
    ],
    whatGetsDenied: [
      'Wrong staffing modifier (AA vs. QK vs. QX)',
      'Time unit calculation errors',
      'Incorrect ASA crosswalk mapping',
      'Concurrency violations (more than 4 cases under direction)'
    ],
    howWeSolveIt: 'We eliminate revenue leaks by capturing every billable minute and applying the correct ASA Crosswalk mappings. Our system automatically monitors concurrency rules to prevent supervision downgrades and ensures physical status modifiers are captured for all eligible commercial contracts.',
    ctaMetric: 'base unit accuracy'
  },
  {
    id: 'behavioral-health',
    name: 'Behavioral Health',
    description: 'Session-based billing has strict time requirements. CPT 90834 (45-min session) is only billable for 38-52 minutes. Go over or under and the code changes — 90832 for 16-37 min, 90837 for 53+ min.',
    details: ['Psychotherapy', 'Medication management', 'Group therapy', 'Telehealth services'],
    whyDifferent: [
      'Add-on code 90833 is frequently denied when documentation doesn\'t separate components.',
      'Telehealth parity laws and POS codes (02 vs. 10) vary wildly by state and payer.',
      'Prior authorization requirements are heavy, often requiring re-auth every 6-12 sessions.',
      'Carve-out networks (Optum, Magellan) have separate credentialing and billing rules.'
    ],
    whatGetsDenied: [
      'Time-based code mismatch with documented session length',
      'Missing telehealth modifiers or wrong POS codes',
      'Psychotherapy add-on billed without qualifying E/M',
      'Exceeded session limits without re-authorization'
    ],
    howWeSolveIt: 'We bridge the gap between clinical care and carve-out network requirements. Med Billing 360 tracks session limits and re-authorization timelines proactively, ensuring that your telehealth billing matches the specific POS and modifier requirements of every payer in your state.',
    ctaMetric: 're-authorization success rate'
  },
  {
    id: 'cardiology',
    name: 'Cardiology',
    description: 'Interventional vs. diagnostic procedure splits. When a diagnostic catheterization converts to an interventional procedure in the same session, the coding changes completely. Modifier 59 or XU is required to unbundle.',
    details: ['Diagnostic tests and catheterizations', 'Electrophysiology studies', 'Echocardiograms', 'Interventional procedures'],
    whyDifferent: [
      'Global surgical periods for cardiac interventions (stents, ablations) bundle follow-up care.',
      'Nuclear cardiology coding requires component billing (A-codes, imaging, stress portion).',
      'Echo and stress echo interpretation vs. technical component splits (modifier 26 vs. TC).',
      'Device interrogation codes (93279-93299) are time-sensitive and have frequency limits.'
    ],
    whatGetsDenied: [
      'Diagnostic/interventional bundling errors',
      'Global period violations',
      'Nuclear cardiology component coding mistakes',
      'Device interrogation frequency limits exceeded'
    ],
    howWeSolveIt: 'Med Billing 360 specializes in the complex unbundling requirements of interventional cardiology. We ensure proper modifier 59/XU application for same-session conversions and manage the technical/professional component splits for nuclear and echo studies to prevent entity-mismatch denials.',
    ctaMetric: 'interventional unbundling accuracy'
  },
  {
    id: 'chiropractic',
    name: 'Chiropractic',
    description: 'Medicare only covers manual manipulation of the spine (98940-98943) to correct subluxation. Everything else — X-rays, exams, therapies — is non-covered.',
    details: ['Spinal manipulation', 'Therapeutic exercises', 'Manual therapy', 'X-rays'],
    whyDifferent: [
      '"Maintenance care" is explicitly excluded; documentation must show active treatment.',
      'Visit limits are universal (often 20-30 per year) and require strict tracking.',
      'The AT modifier (active treatment) is required on Medicare claims.',
      'Modifier 25 abuse is heavily audited for same-day E/M + manipulation.'
    ],
    whatGetsDenied: [
      'Services deemed "maintenance care"',
      'Exceeded annual visit limits',
      'Missing AT modifier on Medicare claims',
      'Non-covered services (exams, therapies, X-rays under Medicare)'
    ],
    howWeSolveIt: 'We protect your revenue by strictly monitoring visit caps and ensuring the AT modifier is applied only when documentation supports active treatment. Our team helps you distinguish between maintenance and acute care in your PCRs to prevent Medicare recoupments.',
    ctaMetric: 'active treatment (AT) modifier compliance'
  },
  {
    id: 'dental',
    name: 'Dental',
    description: 'The medical vs. dental crossover is the entire challenge. CDT codes (dental) and CPT codes (medical) are different code sets billed to different payers. Procedures like oral surgery and sleep apnea appliances may be billable to medical insurance.',
    details: ['Oral surgery', 'Sleep apnea appliances', 'TMJ treatments', 'Trauma-related dental'],
    whyDifferent: [
      'Medical necessity for dental procedures requires a completely different approach.',
      'Oral surgeons routinely need to bill both medical and dental plans for one encounter.',
      'Anesthesia for dental procedures in hospital settings adds another billing layer.',
      'ICD-10 diagnosis coding is required for medical claims, unlike standard dental billing.'
    ],
    whatGetsDenied: [
      'CDT codes submitted to medical payers (wrong code set)',
      'Missing medical necessity for crossover procedures',
      'Coordination of benefits errors between dental and medical plans',
      'Incorrect place-of-service for hospital-based dental'
    ],
    howWeSolveIt: 'Med Billing 360 bridges the gap between CDT and CPT. We specialize in medical-dental crossover billing, ensuring that oral surgery and sleep apnea cases are routed to the correct payer with the necessary ICD-10 specificity and medical necessity documentation.',
    ctaMetric: 'medical-dental crossover recovery'
  },
  {
    id: 'dermatology',
    name: 'Dermatology',
    description: 'The cosmetic vs. medical distinction drives everything. Payers deny any procedure they classify as cosmetic — even when there\'s a medical indication. Documentation must aggressively establish medical necessity.',
    details: ['Skin biopsies', 'Mohs surgery', 'Laser treatments', 'Cryotherapy'],
    whyDifferent: [
      'Mohs micrographic surgery (17311-17315) is among the most complex coding in medicine.',
      'Destruction vs. excision vs. shave removal — three different code families.',
      'Biopsy coding (11102-11107) distinguishes technique (tangential, punch, incisional).',
      'Pathology is frequently unbundled incorrectly when the dermatologist reads the specimen.'
    ],
    whatGetsDenied: [
      'Cosmetic classification of medically necessary procedures',
      'Mohs stage/block documentation errors',
      'Incorrect lesion measurement or margin documentation',
      'Biopsy technique code mismatch'
    ],
    howWeSolveIt: 'We maximize your Mohs revenue by ensuring every stage and block is captured and documented correctly. Our coders are experts in lesion measurement and margin documentation, preventing "cosmetic" downgrades by establishing clear medical necessity for every excision and destruction.',
    ctaMetric: 'Mohs stage-to-block accuracy'
  },
  {
    id: 'durable-medical-equipment',
    name: 'Durable Medical Equipment',
    description: 'HCPCS Level II coding (E-codes, K-codes, L-codes) is a different universe. Certificates of Medical Necessity (CMNs) are required for most high-value equipment — an incomplete CMN equals an automatic denial.',
    details: ['Wheelchairs', 'Oxygen equipment', 'CPAP machines', 'Orthotics'],
    whyDifferent: [
      'Medicare has a 13-month capped rental period before ownership transfers.',
      'Prior authorization is mandatory for power wheelchairs and CPAP devices.',
      'Competitive bidding programs affect pricing in specific geographic areas.',
      'Same/similar equipment denials occur if a patient previously had similar gear.'
    ],
    whatGetsDenied: [
      'Incomplete or missing CMN',
      'Prior authorization not obtained',
      'Rental-to-purchase transition errors',
      'Same/similar equipment on file'
    ],
    howWeSolveIt: 'Med Billing 360 manages the entire CMN and prior authorization lifecycle. We track capped rental periods to ensure smooth ownership transitions and cross-reference patient history to prevent "same/similar" denials before equipment is even delivered.',
    ctaMetric: 'CMN completion rate'
  },
  {
    id: 'emergency-medicine',
    name: 'Emergency Medicine Billing',
    description: 'E/M level selection (99281-99285) is the core revenue driver and the core audit target. Under/over-coding happens daily. Medical decision-making (MDM) complexity — not just time — determines the correct level.',
    details: ['E/M levels', 'Critical care', 'Procedures (sutures, splints)', 'Observation services'],
    whyDifferent: [
      'Critical care time (99291/99292) requires meticulous time documentation.',
      'High volume of uninsured/self-pay patients creates unique collection challenges.',
      'No Surprises Act compliance: balance billing restrictions on out-of-network services.',
      'Observation vs. inpatient admission coding affects downstream hospital reimbursement.'
    ],
    whatGetsDenied: [
      'E/M level not supported by documentation',
      'Critical care time documentation gaps',
      'Observation vs. inpatient status errors',
      'No Surprises Act/balance billing violations'
    ],
    howWeSolveIt: 'Med Billing 360 focuses on MDM complexity documentation to ensure your E/M levels are both optimized and audit-proof. We navigate the complexities of the No Surprises Act and implement specialized workflows for self-pay collections, maximizing recovery in the high-pressure ER environment.',
    ctaMetric: 'critical care time capture'
  },
  {
    id: 'family-practice',
    name: 'Family Practice',
    description: 'High-volume E/M coding is the revenue engine. The temptation to downcode for "safety" leaves significant money on the table, while upcoding without support creates massive compliance risk.',
    details: ['Wellness visits', 'Chronic care management', 'Immunizations', 'Minor procedures'],
    whyDifferent: [
      'Splitting wellness and problem visits requires modifier 25 and clear separation.',
      'Chronic Care Management (CCM) represents significant untapped revenue.',
      'Vaccine administration codes have specific rules about age and counseling.',
      'Annual Wellness Visit (AWV) codes are Medicare-specific and can\'t be bundled.'
    ],
    whatGetsDenied: [
      'Preventive visit billed with problem-oriented E/M without modifier 25',
      'AWV billed with preventive visit code (duplicate)',
      'E/M level unsupported by MDM documentation',
      'CCM billed without patient consent on file'
    ],
    howWeSolveIt: 'We help Family Practices capture the revenue they often miss, particularly in Chronic Care Management and properly split wellness/problem visits. Our team ensures your MIPS quality reporting is tied directly to your billing, protecting your future reimbursement adjustments.',
    ctaMetric: 'CCM revenue capture'
  },
  {
    id: 'gastroenterology',
    name: 'Gastroenterology',
    description: 'Endoscopy bundling rules are the central challenge. When a diagnostic endoscopy converts to a therapeutic procedure (e.g., biopsy during colonoscopy), the diagnostic component is bundled into the therapeutic code.',
    details: ['Colonoscopies', 'EGDs', 'Biopsies', 'Infusion services'],
    whyDifferent: [
      'Multiple polypectomies in different locations require complex modifier 59/XS usage.',
      'Screening vs. diagnostic colonoscopy distinction determines patient cost-sharing.',
      'Global surgical periods for endoscopic procedures bundle post-procedure visits.',
      'GI drug administration (infliximab for IBD) adds J-code billing complexity.'
    ],
    whatGetsDenied: [
      'Diagnostic and therapeutic endoscopy billed together',
      'Incorrect modifier usage for multiple polypectomies',
      'Screening-to-diagnostic conversion billing errors',
      'Drug administration coding errors for biologics'
    ],
    howWeSolveIt: 'Med Billing 360 manages the "screening-to-diagnostic" conversion process to minimize patient complaints and maximize practice revenue. We are experts in the modifier cascade for multiple polypectomies and ensure your biologic J-code billing is accurate to the unit.',
    ctaMetric: 'screening-to-diagnostic conversion accuracy'
  },
  {
    id: 'general-surgery',
    name: 'General Surgery',
    description: 'Global surgical periods (10-day minor, 90-day major) bundle all related follow-up care. Billing separately for post-op visits during the global period is a guaranteed denial.',
    details: ['Laparoscopic surgery', 'Hernia repairs', 'Appendectomies', 'Wound care'],
    whyDifferent: [
      'Modifier 25 overuse on same-day E/M + procedure is a top audit trigger.',
      'Multiple procedure discounting: 100% for first, 50% for second, etc.',
      'Add-on codes (+) cannot be billed as standalone procedures.',
      'Laterality modifiers (LT/RT, 50) are frequently misapplied in breast/hernia surgery.'
    ],
    whatGetsDenied: [
      'E/M during global surgical period without modifier 24/58/78/79',
      'Modifier 25 not supported by documentation',
      'Multiple procedure modifier errors',
      'Add-on codes billed without primary procedure'
    ],
    howWeSolveIt: 'We master the surgical modifier cascade to ensure you are paid for every "separately identifiable" service. Our team manages the global period timeline for your entire patient panel, preventing accidental double-billing while capturing all unrelated services that are eligible for reimbursement.',
    ctaMetric: 'global period unbundling'
  },
  {
    id: 'hospitalist-billing',
    name: 'Hospitalist Billing',
    description: 'Admission and discharge on the same day require specific codes (99234-99236). Billing both an initial hospital care and a discharge management code separately will trigger an immediate denial.',
    details: ['Inpatient admissions', 'Daily rounds', 'Discharge planning', 'Consultations'],
    whyDifferent: [
      'Shared/split visits between attending and NP/PA require specific documentation.',
      'Subsequent care level selection (99231-99233) requires clear interval changes.',
      'Observation-to-inpatient conversions are a constant source of confusion.',
      'Cross-coverage billing must reflect who actually saw the patient.'
    ],
    whatGetsDenied: [
      'Same-day admit/discharge coding errors',
      'Split/shared visit documentation deficiencies',
      'Observation vs. inpatient status mismatches',
      'Cross-coverage attribution errors'
    ],
    howWeSolveIt: 'Med Billing 360 streamlines the hospitalist revenue cycle by focusing on accurate status tracking (Observation vs. Inpatient) and split/shared visit compliance. We ensure that same-day admit/discharge scenarios are coded correctly the first time, reducing your administrative burden.',
    ctaMetric: 'observation-to-inpatient status accuracy'
  },
  {
    id: 'internal-medicine',
    name: 'Internal Medicine',
    description: 'Complex E/M coding for multimorbid patients. Internal medicine sees patients with 5-10 chronic conditions simultaneously — MDM complexity frequently supports level 4-5 visits, but undercoding is rampant.',
    details: ['Complex E/M', 'Care coordination', 'Diagnostic testing', 'Preventive services'],
    whyDifferent: [
      'Chronic Care Management (CCM) and Principal Care Management (PCM) are massive untapped revenue.',
      'Transitional Care Management (TCM) has strict timing requirements (2-day contact, 7/14-day visit).',
      'HCC (Hierarchical Condition Category) coding accuracy affects Medicare Advantage revenue.',
      'Annual Wellness Visit (AWV) documentation differs from standard preventive visits.'
    ],
    whatGetsDenied: [
      'E/M level unsupported by complexity documentation',
      'CCM/PCM billed without consent or required time',
      'TCM timing requirements not met',
      'HCC diagnoses not documented at required specificity'
    ],
    howWeSolveIt: 'We systematically identify patients eligible for CCM, PCM, and TCM, ensuring all consent and timing requirements are met to capture this significant revenue stream. Our team focuses on HCC coding specificity to protect your performance in risk-adjusted payment models.',
    ctaMetric: 'TCM capture rate'
  },
  {
    id: 'massage-therapy',
    name: 'Massage Therapy',
    description: 'Extremely limited payer coverage. Most commercial plans don\'t cover massage therapy at all, and Medicare explicitly excludes it. Revenue depends on workers\' comp, auto accident/PIP, and cash-pay.',
    details: ['Manual therapy', 'Neuromuscular re-education', 'Myofascial release', 'Trigger point therapy'],
    whyDifferent: [
      'Prior authorization is almost always required and must show medical necessity, not wellness.',
      'CPT 97140 is shared with PTs and Chiros; payers may restrict who can bill it.',
      'Many payers won\'t credential LMTs, making in-network billing impossible.',
      'Time documentation must be precise due to the 8-minute rule for 97140.'
    ],
    whatGetsDenied: [
      'Service not covered under patient\'s plan',
      'Provider type not eligible to bill the code',
      'Missing prior authorization',
      '8-minute rule violations'
    ],
    howWeSolveIt: 'Med Billing 360 specializes in the niche world of LMT billing for workers\' comp and personal injury cases. We manage the heavy prior authorization burden and ensure your time documentation is audit-proof according to the 8-minute rule.',
    ctaMetric: 'workers\' comp reimbursement'
  },
  {
    id: 'mental-health',
    name: 'Mental Health',
    description: 'Psychotherapy code selection is strictly time-based. Documenting 50 minutes but billing 90837 (which requires 53+) is a guaranteed denial or audit trigger.',
    details: ['Individual therapy', 'Family therapy', 'Psychiatric evaluations', 'Crisis intervention'],
    whyDifferent: [
      'Add-on codes (90833, 90836) for combined med management + therapy require clear separation.',
      'Telehealth expansion introduces POS code complexity (02 vs. 10) and modifier requirements.',
      'Psychological testing codes (96130-96139) have specific supervision requirements.',
      'Incident-to billing for therapists under physician supervision has strict "direct supervision" rules.'
    ],
    whatGetsDenied: [
      'Session time doesn\'t match code billed',
      'Psychotherapy add-on without qualifying E/M',
      'Telehealth modifier/POS errors',
      'Exceeded session limits without re-authorization'
    ],
    howWeSolveIt: 'We bridge the gap between clinical session time and billing accuracy. Med Billing 360 proactively tracks session limits and manages the complex "incident-to" requirements, ensuring your telehealth and testing services are reimbursed at the highest eligible rates.',
    ctaMetric: 'session-to-code accuracy'
  },
  {
    id: 'neurology',
    name: 'Neurology',
    description: 'EEG and EMG bundling rules are uniquely complex. Routine EEG, prolonged monitoring, and video EEG each have different rules about what components can be billed together.',
    details: ['EEGs', 'EMGs', 'Nerve conduction studies', 'Botox for migraines'],
    whyDifferent: [
      'EMG/nerve conduction studies have professional (26) and technical (TC) components.',
      'Prolonged service codes are critical for complex cases (epilepsy, MS) exceeding time thresholds.',
      'Botox for migraine (64615) requires documentation of prior treatment failure.',
      'Sleep study interpretation has specific credentialing and coding requirements.'
    ],
    whatGetsDenied: [
      'EEG/EMG component bundling errors',
      'Prolonged service time documentation gaps',
      'Botox injection medical necessity not met',
      'Sleep study interpretation credentialing issues'
    ],
    howWeSolveIt: 'Med Billing 360 masters the TC/PC splits for your diagnostic equipment and ensures your prolonged service time is captured correctly. We manage the prior authorization and medical necessity documentation for high-value treatments like Botox and chemodenervation.',
    ctaMetric: 'diagnostic component recovery'
  },
  {
    id: 'ob-gyn',
    name: 'OB Gyn',
    description: 'The global OB package is the defining challenge. One code (e.g., 59400) covers up to 13 antepartum visits, delivery, and 6 weeks of postpartum care. Package splitting when care transfers is extremely complex.',
    details: ['Global OB packages', 'Gynecological surgery', 'Ultrasounds', 'Well-woman exams'],
    whyDifferent: [
      'Insurance changes mid-pregnancy force splitting between two payers — a coordination nightmare.',
      'Complications during pregnancy require separate billing outside the global package.',
      'High-risk OB visits should be billed as standard E/M, not antepartum care.',
      'Postpartum care extends 42 days; visits after that are outside the global period.'
    ],
    whatGetsDenied: [
      'Global package billed when care was split between providers',
      'Complications billed inside the global package without unbundling',
      'Insurance-change mid-pregnancy coordination errors',
      'Postpartum visit billed outside the 42-day window'
    ],
    howWeSolveIt: 'We specialize in the "unbundling" of the global OB package when complications arise or insurance changes. Med Billing 360 ensures that every antepartum-only or delivery-only scenario is coded correctly to prevent coordination-of-benefits denials.',
    ctaMetric: 'global package recovery'
  },
  {
    id: 'occupational-health',
    name: 'Occupational Health',
    description: 'Workers\' compensation billing is a completely different system. Each state has its own fee schedule, forms, and filing requirements. There are no universal CPT guidelines — many states use their own modified codes.',
    details: ['Workers compensation', 'DOT physicals', 'Drug screenings', 'Injury management'],
    whyDifferent: [
      'Employer billing for physicals and drug tests are cash/contract services, not insurance.',
      'Return-to-work and functional capacity evaluations (FCEs) have strict regulatory standards.',
      'OSHA-mandated surveillance exams require tracking of regulatory compliance timelines.',
      'Injury causation documentation must clearly establish the work-related nature of the condition.'
    ],
    whatGetsDenied: [
      'Wrong fee schedule applied for the state',
      'Missing employer authorization for services',
      'Work-relatedness not established in documentation',
      'State-specific form requirements not met'
    ],
    howWeSolveIt: 'Med Billing 360 manages the state-by-state fee schedule variations and employer-direct billing contracts. We ensure your injury causation documentation meets the strict standards of workers\' comp carriers, reducing disputes and accelerating payment in the complex occupational health landscape.',
    ctaMetric: 'workers\' comp fee schedule compliance'
  },
  {
    id: 'oncology',
    name: 'Oncology',
    description: 'Drug administration coding is the revenue backbone — and the most complex coding in medicine. Chemotherapy infusion codes are time-based and require exact start/stop times. Sequential vs. concurrent rules are strict.',
    details: ['Chemotherapy administration', 'Radiation oncology', 'Infusion services', 'Genetic testing'],
    whyDifferent: [
      'The CMS infusion hierarchy is non-negotiable: chemo > therapeutic > hydration.',
      'J-code drug billing requires exact dosage-to-unit conversion (e.g., per 10 mg).',
      'Drug wastage reporting (modifier JW) is mandatory for single-use vials.',
      'Facility vs. professional billing splits (HOPPS vs. MPFS) have completely different rates.'
    ],
    whatGetsDenied: [
      'Infusion hierarchy sequencing errors',
      'Drug unit miscalculations',
      'Missing or incorrect JW modifier for wastage',
      'Prior authorization not obtained before treatment'
    ],
    howWeSolveIt: 'We master the infusion hierarchy and J-code unit conversions to prevent the 30% initial denial rate common in oncology. Med Billing 360 rigorously tracks drug wastage with the JW modifier and manages the heavy prior authorization load for chemotherapy and biologics.',
    ctaMetric: 'J-code unit accuracy'
  },
  {
    id: 'optometry',
    name: 'Optometry',
    description: 'Medical vs. vision insurance routing is the fundamental challenge. A routine eye exam is a vision benefit; an exam for a medical condition (glaucoma, dry eye) is a medical benefit. Splitting these correctly is vital.',
    details: ['Vision exams', 'Medical eye exams', 'Glaucoma management', 'Retinal imaging'],
    whyDifferent: [
      'Medicare does not cover routine vision exams or refractive services (92015).',
      'Modifier 25 is required when billing a medical E/M and a refraction on the same day.',
      'OCT, visual field testing, and fundus photography have specific frequency limits.',
      'VSP and EyeMed have their own unique fee schedules and authorization requirements.'
    ],
     whatGetsDenied: [
      'Medical exam billed to vision plan (or vice versa)',
      'Refraction billed to Medicare',
      'Missing modifier 25 on same-day medical + refraction',
      'Diagnostic test frequency limits exceeded'
    ],
    howWeSolveIt: 'Med Billing 360 specializes in the "routing" logic between medical and vision plans. We ensure your medical eye exams (92012/92014) are billed to the correct carrier and monitor frequency limits for diagnostic tests to prevent non-covered service denials.',
    ctaMetric: 'medical-vision routing accuracy'
  },
  {
    id: 'oral-maxillofacial',
    name: 'Oral and Maxillofacial',
    description: 'Medical/dental crossover billing is the dominant challenge. Trauma, pathology, and orthognathic surgery go to medical; tooth extraction goes to dental. TMJ treatment depends entirely on the payer.',
    details: ['Wisdom tooth extractions', 'Dental implants', 'Jaw surgery', 'Facial trauma'],
    whyDifferent: [
      'Surgical complexity requires CPT selection from the 21000-21499 range for facial bone.',
      'Anesthesia may be billable to medical even when the surgery is billed to dental.',
      'Coordination of benefits (COB) between medical and dental carriers is a constant hurdle.',
      'Prior authorization requirements differ significantly between medical and dental plans.'
    ],
    whatGetsDenied: [
      'Medical procedure billed to dental plan (or vice versa)',
      'Missing medical necessity for orthognathic surgery',
      'COB errors between medical and dental carriers',
      'Incorrect facial bone CPT code selection'
    ],
    howWeSolveIt: 'We navigate the medical-dental coordination of benefits maze for you. Med Billing 360 ensures your orthognathic and trauma cases are authorized by medical plans and that your anesthesia services are captured regardless of which carrier handles the primary surgery.',
    ctaMetric: 'orthognathic authorization success'
  },
  {
    id: 'orthopedic',
    name: 'Orthopedic',
    description: 'Global surgical periods (90-day for major procedures) are the primary constraint. Every post-op visit, cast application, and routine follow-up is included. Only truly unrelated problems are separately billable.',
    details: ['Joint replacements', 'Fracture care', 'Arthroscopic surgery', 'Physical therapy'],
    whyDifferent: [
      'Fracture care coding distinguishes between initial treatment, subsequent, and sequelae.',
      'Multiple procedure discounting significantly impacts revenue for bilateral replacements.',
      'Arthroscopic procedures bundle the arthroscopy into the therapeutic procedure.',
      'Spine surgery coding is among the most complex, involving instrumentation and fusion levels.'
    ],
    whatGetsDenied: [
      'Post-op visit billed separately during global period',
      'Fracture care ICD-10 7th character errors',
      'DME billed incorrectly during global period',
      'Arthroscopic procedure bundling errors'
    ],
    howWeSolveIt: 'Med Billing 360 masters the 90-day global period to prevent accidental double-billing while capturing every separately billable DME item and unrelated E/M. We specialize in the complex coding of spine surgery and arthroscopic bundling to maximize your surgical revenue.',
    ctaMetric: 'global period compliance'
  },
  {
    id: 'otolaryngology',
    name: 'Otolaryngology',
    description: 'Sinus surgery bundling is the central coding challenge. Endoscopic sinus surgery codes (31231-31297) have aggressive NCCI bundling edits. Performing work in multiple sinuses requires modifier 59/XS.',
    details: ['Sinus surgery', 'Hearing tests', 'Tonsillectomies', 'Laryngoscopies'],
    whyDifferent: [
      'Audiology codes have strict credentialing requirements (audiologist vs. ENT).',
      'Allergy testing and immunotherapy in ENT follow complex pure-allergy rules.',
      'Tonsillectomy/adenoidectomy coding distinguishes by patient age and technique.',
      'In-office procedures (balloon sinuplasty) have specific facility/non-facility rate differences.'
    ],
    whatGetsDenied: [
      'Sinus surgery bundling errors (multiple sinuses without modifier)',
      'Audiology code credentialing issues',
      'Allergy testing bundling violations',
      'In-office procedure place-of-service errors'
    ],
    howWeSolveIt: 'Med Billing 360 masters the sinus surgery bundling hierarchy to ensure you are paid for every distinct sinus addressed. We manage the credentialing requirements for your audiology services and ensure in-office procedures like balloon sinuplasty are billed at the correct non-facility rates.',
    ctaMetric: 'sinus surgery unbundling'
  },
  {
    id: 'pain-management',
    name: 'Pain Management',
    description: 'Injection coding (64400-64530) with fluoroscopic guidance is a bundling minefield. Some payers bundle guidance into the injection; others don\'t. Getting the pairing wrong is a top revenue leak.',
    details: ['Epidural injections', 'Facet blocks', 'Trigger point injections', 'Spinal cord stimulators'],
    whyDifferent: [
      'Epidural steroid injections (ESI) have frequency limits (often 3 per region per year).',
      'Ablation requires documented successful diagnostic blocks (staged protocol).',
      'Urine drug screens are major audit targets; presumptive vs. definitive testing matters.',
      'Implantable devices (SCS, pumps) involve both surgical and programming codes.'
    ],
    whatGetsDenied: [
      'Imaging guidance bundled into injection code',
      'ESI frequency limits exceeded',
      'RFA without prior documented diagnostic blocks',
      'Excessive drug testing without clinical justification'
    ],
    howWeSolveIt: 'We implement a staged protocol tracking system to ensure your ablations are always supported by documented diagnostic blocks. Med Billing 360 monitors ESI frequency limits across your patient panel and ensures your fluoroscopic guidance is captured wherever eligible.',
    ctaMetric: 'ESI frequency compliance'
  },
  {
    id: 'pathology',
    name: 'Pathology',
    description: 'TC (Technical Component) vs. Professional Component (26) splits define pathology billing. The lab running the slides bills TC; the pathologist reading them bills 26. Wrong modifier = paying the wrong entity.',
    details: ['Surgical pathology', 'Cytopathology', 'Clinical laboratory tests', 'Molecular diagnostics'],
    whyDifferent: [
      'Surgical pathology levels (88302-88309) are based on specimen complexity.',
      'IHC, molecular testing, and genetic testing have rapidly evolving coverage requirements.',
      'Reference lab arrangements require modifier 90 and create billing chain complexity.',
      'CLIA certification requirements determine what tests a lab can perform and bill.'
    ],
    whatGetsDenied: [
      'TC/PC modifier errors',
      'Surgical pathology level mismatch with specimen',
      'IHC and molecular test coverage limitations',
      'Reference lab modifier omissions'
    ],
    howWeSolveIt: 'Med Billing 360 specializes in the TC/PC split for independent labs and hospital-based pathologists. We stay ahead of the curve on molecular and IHC coding, ensuring your reference lab arrangements are compliant with modifier 90 requirements.',
    ctaMetric: 'TC/PC modifier accuracy'
  },
  {
    id: 'pediatrics',
    name: 'Pediatrics',
    description: 'Age-based E/M code selection is critical. Preventive visit codes are split by precise age ranges. Using the wrong age range code for a well-child visit is an automatic denial.',
    details: ['Well-child visits', 'Immunizations', 'Developmental screenings', 'Acute illness care'],
    whyDifferent: [
      'Vaccine administration codes differ by age and counseling (90460 vs. 90471).',
      'Vaccines for Children (VFC) program: federal vaccines can\'t be billed, only admin fees.',
      'Well-child + sick visit on the same day requires modifier 25 and clear separation.',
      'Developmental screening codes (96110, 96127) are often-missed revenue opportunities.'
    ],
    whatGetsDenied: [
      'Age-group code mismatch for preventive visits',
      'Vaccine administration code/age errors',
      'VFC-eligible vaccine billed to insurance (instead of admin fee only)',
      'Missing modifier 25 for combined well + sick visits'
    ],
    howWeSolveIt: 'We help pediatric practices capture every billable service, from developmental screenings to properly split well/sick visits. Med Billing 360 manages the complexities of the VFC program and ensures your vaccine administration codes match the age and counseling documentation.',
    ctaMetric: 'well-child/sick visit recovery'
  },
  {
    id: 'pharmacy-billing',
    name: 'Pharmacy Billing',
    description: 'NDC (National Drug Code) requirements drive everything. Every drug dispensed must be linked to its 11-digit NDC. Payers reject claims with invalid, outdated, or mismatched NDCs.',
    details: ['Prescription claims', 'Medication therapy management', 'Immunizations', 'Compounding'],
    whyDifferent: [
      '340B compliance is a minefield; discounted drugs can\'t be billed at full price.',
      'PBM contract terms, DIR fees, and claw-backs create revenue unpredictability.',
      'Specialty pharmacy billing involves buy-and-bill vs. specialty distribution models.',
      'Prior authorization for specialty medications can delay care and increase burden.'
    ],
    whatGetsDenied: [
      'Invalid or mismatched NDC',
      '340B duplicate discount violations',
      'Quantity limit or refill-too-soon rejections',
      'Specialty drug step therapy requirements not met'
    ],
    howWeSolveIt: 'Med Billing 360 manages the NDC-to-HCPCS crosswalk to ensure your drug claims are never rejected for code mismatches. We specialize in 340B compliance and specialty pharmacy billing, helping you navigate PBM DIR fees and claw-backs to protect your pharmacy\'s margins.',
    ctaMetric: 'NDC-to-HCPCS accuracy'
  },
  {
    id: 'physical-therapy',
    name: 'Physical Therapy',
    description: 'The 8-Minute Rule governs everything. One billable unit = 15 minutes of direct skilled care, but a minimum of 8 minutes is required to bill even one unit. Getting the math wrong is the #1 billing error in PT.',
    details: ['Therapeutic exercises', 'Manual therapy', 'Neuromuscular re-education', 'Gait training'],
    whyDifferent: [
      'The KX modifier threshold: Medicare requires it for charges above ~$2,480.',
      'Therapy cap accumulation is beneficiary-wide, not provider-specific.',
      'GP modifier is required on every PT service billed to Medicare.',
      'PTA services require the CQ modifier and are reimbursed at 85% of the PT rate.'
    ],
    whatGetsDenied: [
      '8-minute rule unit miscalculation',
      'Missing KX modifier above therapy threshold',
      'Missing GP modifier on Medicare claims',
      'PTA services billed at full PT rate'
    ],
    howWeSolveIt: 'Med Billing 360 automates the 8-minute rule calculations and KX modifier threshold tracking. We ensure your GP and CQ modifiers are applied correctly to every Medicare claim, protecting you from the Multiple Procedure Payment Reduction (MPPR) revenue hits.',
    ctaMetric: '8-minute rule accuracy'
  },
  {
    id: 'plastic-surgery',
    name: 'Plastic Surgery',
    description: 'Cosmetic exclusions drive everything. Rhinoplasty, blepharoplasty, and breast reduction may or may not be covered depending on whether the indication is functional or cosmetic.',
    details: ['Reconstructive surgery', 'Cosmetic surgery', 'Skin grafts', 'Hand surgery'],
    whyDifferent: [
      'Documentation must prove medical necessity (e.g., visual field impairment for eyelids).',
      'Pre-authorization with clinical photographs is standard for reconstructive procedures.',
      'Breast reconstruction is mandated by WHCRA, but the auth process is still complex.',
      'Wound repair coding (12001-13160) requires precise layer documentation.'
    ],
    whatGetsDenied: [
      'Procedure deemed cosmetic despite medical indication',
      'Missing pre-authorization or clinical photographs',
      'Wound repair complexity level unsupported',
      'Reconstruction coding errors'
    ],
    howWeSolveIt: 'We specialize in establishing medical necessity for reconstructive procedures that payers often default to "cosmetic." Med Billing 360 manages the clinical photograph and functional test requirements for your pre-authorizations, ensuring your reconstructive work is fully reimbursed.',
    ctaMetric: 'reconstructive authorization success'
  },
  {
    id: 'podiatry',
    name: 'Podiatry',
    description: 'Routine foot care is categorically excluded by Medicare — UNLESS the patient has a systemic condition (diabetes, PVD) that makes self-care dangerous. This exception is the entire billing strategy.',
    details: ['Foot surgery', 'Orthotics', 'Wound care', 'Routine foot care'],
    whyDifferent: [
      'Q modifiers (Q7, Q8, Q9) are required to indicate the class of systemic findings.',
      'Trophic changes (hair growth, nail thickening, etc.) must be meticulously documented.',
      'Patient must be under active care of a physician for the systemic condition within 6 months.',
      'Diabetic therapeutic shoes (A5500-A5514) require a specific certification process.'
    ],
    whatGetsDenied: [
      'Routine foot care billed without systemic condition documentation',
      'Missing or incorrect Q modifier',
      'Insufficient trophic change documentation',
      'No treating physician for systemic condition within 6 months'
    ],
    howWeSolveIt: 'Med Billing 360 masters the "systemic condition exception" for routine foot care. We ensure your Q modifiers match your trophic change documentation and verify the treating physician\'s active care status before submission, protecting you from Medicare\'s high improper payment rates in podiatry.',
    ctaMetric: 'Q modifier compliance'
  },
  {
    id: 'primary-care',
    name: 'Primary Care',
    description: 'Preventive care coding (AWV, well-child/adult visits) vs. problem-oriented visits must be cleanly separated. Medicare patients cannot be billed for both an AWV and a preventive visit in the same year.',
    details: ['E/M visits', 'Preventive screenings', 'Chronic disease management', 'Care coordination'],
    whyDifferent: [
      'Chronic Care Management (99490) requires patient consent and 20+ minutes of staff time.',
      'RPM (Remote Patient Monitoring) requires 16+ days of data collection per month.',
      'MIPS/APM quality reporting directly ties to coding accuracy.',
      'HCC coding for risk adjustment is critical for Medicare Advantage revenue.'
    ],
    whatGetsDenied: [
      'AWV + preventive visit billed in same year for Medicare',
      'CCM billed without documented consent',
      'RPM billed without 16-day data requirement',
      'Preventive/problem visit not properly separated'
    ],
    howWeSolveIt: 'We help primary care practices capture untapped revenue from CCM and RPM while ensuring strict compliance with consent and data collection requirements. Med Billing 360 focuses on HCC coding accuracy to maximize your performance in risk-adjusted and value-based payment models.',
    ctaMetric: 'CCM/RPM revenue capture'
  },
  {
    id: 'pulmonology',
    name: 'Pulmonology',
    description: 'Pulmonary Function Testing (PFT) coding involves multiple components — spirometry, lung volumes, diffusion capacity — each with separate codes that have specific bundling rules.',
    details: ['PFTs', 'Bronchoscopies', 'Sleep studies', 'Oxygen management'],
    whyDifferent: [
      'Critical care time (99291/99292) overlaps with many pulmonology services.',
      'Bronchoscopy coding has complex add-on structures for diagnostic vs. therapeutic.',
      'Sleep study interpretation adds another code set (95782-95811).',
      'Oxygen therapy prescriptions require specific documentation for ongoing DME coverage.'
    ],
    whatGetsDenied: [
      'PFT bundling errors',
      'Critical care time documentation gaps',
      'Bronchoscopy add-on code misuse',
      'Oxygen prescription documentation insufficient for DME'
    ],
    howWeSolveIt: 'Med Billing 360 masters the PFT component hierarchy and bronchoscopy add-on structures. We ensure your critical care time is documented with precision and that your oxygen prescriptions meet the strict DME coverage standards to prevent downstream denials.',
    ctaMetric: 'PFT component recovery'
  },
  {
    id: 'radiation-oncology',
    name: 'Radiation Oncology',
    description: 'Every radiation treatment episode involves multiple billable phases: treatment planning, simulation, dosimetry, treatment delivery, and weekly management. Missing one phase is a major revenue leak.',
    details: ['Treatment planning', 'IMRT', 'SBRT', 'Brachytherapy'],
    whyDifferent: [
      'Treatment planning levels (simple, intermediate, complex) must match clinical scenarios.',
      'Weekly treatment management (77427) is billable for each 5-fraction week.',
      'IMRT and SBRT have specific delivery and planning codes that differ from conventional.',
      'Prior authorization for advanced techniques (IMRT, SBRT, proton) is mandatory.'
    ],
    whatGetsDenied: [
      'Treatment planning level overcoded',
      'Weekly management billed for incomplete weeks',
      'IMRT/SBRT authorization not obtained',
      'Simulation and delivery bundling errors'
    ],
    howWeSolveIt: 'Med Billing 360 manages the complex fraction-based billing of radiation oncology. We ensure your treatment planning levels are audit-proof and that your weekly management codes are captured for every eligible fraction course, while handling the heavy prior authorization load for advanced modalities.',
    ctaMetric: 'fraction-based billing accuracy'
  },
  {
    id: 'radiology',
    name: 'Radiology',
    description: 'TC (Technical Component) vs. PC (Professional Component) vs. Global billing is the foundational distinction. Wrong modifier selection results in payment to the wrong entity.',
    details: ['X-rays', 'MRIs', 'CT scans', 'Ultrasounds'],
    whyDifferent: [
      'Contrast bundling: Studies with and without contrast have specific, non-interchangeable codes.',
      'Multiple imaging study reduction rules apply when multiple studies occur on the same day.',
      'Prior authorization for advanced imaging (MRI, CT, PET) is required through RBMs.',
      'Bilateral modifier (50) vs. separate studies (59) depends on the specific study and payer.'
    ],
    whatGetsDenied: [
      'TC/26 modifier errors',
      'Contrast level coding mismatch',
      'Missing RBM prior authorization',
      'Multiple study reduction miscalculated'
    ],
    howWeSolveIt: 'We specialize in the TC/PC split for imaging centers and independent radiologists. Med Billing 360 manages the RBM prior authorization process (eviCore, AIM) and ensures your contrast and multiple-study reduction rules are applied correctly to maximize global and component reimbursement.',
    ctaMetric: 'RBM authorization success'
  },
  {
    id: 'rehab-billing',
    name: 'Rehab Billing',
    description: 'Functional limitation reporting and measurable outcome documentation are the foundation of medical necessity. "Patient tolerated treatment well" is no longer sufficient for reimbursement.',
    details: ['Inpatient rehab', 'Outpatient rehab', 'Occupational therapy', 'Speech therapy'],
    whyDifferent: [
      'The 8-minute rule applies to all timed therapy codes across PT, OT, and SLP.',
      'Therapy thresholds (KX modifier) apply across combined caps for PT + SLP and OT.',
      'Inpatient rehab facilities (IRFs) use the IRF-PPS with case-mix groups (CMGs).',
      'The 60% rule requires specific qualifying diagnoses to maintain IRF status.'
    ],
    whatGetsDenied: [
      'Functional documentation insufficient for medical necessity',
      '8-minute rule violations',
      'KX modifier missing above threshold',
      'IRF CMG assignment errors'
    ],
    howWeSolveIt: 'Med Billing 360 ensures your rehab documentation meets the "skilled" standard required for IRF and outpatient therapy. We manage the CMG assignments and 60% rule compliance for facilities, while tracking therapy cap accumulation for outpatient providers to prevent threshold denials.',
    ctaMetric: 'functional outcome documentation compliance'
  },
  {
    id: 'rheumatology',
    name: 'Rheumatology',
    description: 'Infusion billing for biologics drives major revenue but creates major complexity. The drug J-code, the infusion administration CPT, and the E/M must all be correctly paired.',
    details: ['Infusion services', 'Joint injections', 'Complex E/M', 'Laboratory testing'],
    whyDifferent: [
      'Drug cost management: ASP + 6% under Medicare often falls below actual acquisition cost.',
      'Prior authorization for biologics is universal and often requires step therapy proof.',
      'Injection coding for joints (20610-20611) vs. infusion coding uses different families.',
      'E/M coding for complex autoimmune disease (lupus, RA) should reflect high MDM.'
    ],
    whatGetsDenied: [
      'Biologic drug J-code/unit errors',
      'Infusion administration sequencing errors',
      'Step therapy not documented',
      'Prior auth not obtained for biologics'
    ],
    howWeSolveIt: 'We master the "buy-and-bill" cycle for rheumatology, ensuring your biologic J-code units are accurate and your step therapy documentation is submitted with every prior authorization. Med Billing 360 focuses on capturing the high MDM complexity of your autoimmune patient panel.',
    ctaMetric: 'biologic J-code recovery'
  },
  {
    id: 'skilled-nursing',
    name: 'Skilled Nursing Facility',
    description: 'SNF consolidated billing: Part A covers virtually everything — therapy, drugs, labs, radiology. Separately billing Medicare Part B for these services is a major compliance risk.',
    details: ['Room and board', 'Therapy services', 'Nursing care', 'Medical supplies'],
    whyDifferent: [
      'PDPM (Patient-Driven Payment Model) classification determines the per-diem payment.',
      'Therapy services must meet the "skilled" standard, not just maintenance care.',
      'Part A to Part B transitions require completely different billing rules after 100 days.',
      'MDS (Minimum Data Set) accuracy directly drives PDPM payment levels.'
    ],
    whatGetsDenied: [
      'Part B billing for consolidated Part A services',
      'PDPM classification errors',
      'Skilled level of care not documented',
      'Part A to Part B transition billing errors'
    ],
    howWeSolveIt: 'Med Billing 360 ensures your PDPM classifications are accurate and supported by MDS documentation. We manage the complex transition from Part A to Part B billing and protect your facility from consolidated billing violations by auditing all ancillary service claims.',
    ctaMetric: 'PDPM classification accuracy'
  },
  {
    id: 'sleep-disorder',
    name: 'Sleep Disorder',
    description: 'Split-night study coding is the primary challenge. When a diagnostic polysomnography transitions to CPAP titration in the same night, the entire study is coded differently. Incorrect coding results in denial.',
    details: ['Polysomnography', 'CPAP/BiPAP titration', 'Home sleep testing', 'Sleep consultations'],
    whyDifferent: [
      'Home sleep testing (HST) is now the first-line study for most uncomplicated OSA.',
      'In-lab polysomnography now requires heavy medical necessity documentation (comorbidities).',
      'MSLT and MWT have specific indication requirements tied to narcolepsy diagnoses.',
      'DME follow-up (CPAP supplies) requires separate, ongoing billing workflows.'
    ],
    whatGetsDenied: [
      'In-lab polysomnography without prior HST or documented medical necessity',
      'Split-night study coding errors',
      'MSLT/MWT without qualifying indication',
      'DME supply frequency limits exceeded'
    ],
    howWeSolveIt: 'Med Billing 360 manages the transition from diagnostic to titration coding for split-night studies. We ensure your in-lab PSG claims are supported by the necessary comorbidity documentation to satisfy payer "HST-first" policies and monitor DME supply limits for your ongoing CPAP revenue.',
    ctaMetric: 'split-night coding accuracy'
  },
  {
    id: 'sports-medicine',
    name: 'Sports Medicine',
    description: 'Injury-based coding requires specific ICD-10 codes that distinguish acute injury from chronic condition, affected structure, laterality, and episode of care (initial/subsequent/sequela).',
    details: ['Injury evaluations', 'Therapeutic exercises', 'Joint injections', 'Concussion management'],
    whyDifferent: [
      'Regenerative medicine (PRP, stem cell) often has limited to no insurance coverage.',
      'Joint injection coding (20600-20611) depends on joint size and must match anatomy.',
      'Concussion management has specific coding with rapidly evolving coverage policies.',
      'Workers\' comp and auto accident cases are common and require separate billing processes.'
    ],
    whatGetsDenied: [
      'Regenerative medicine billed to insurance when non-covered',
      'Joint injection size/location mismatch',
      'Injury ICD-10 specificity insufficient',
      'DME not pre-authorized'
    ],
    howWeSolveIt: 'We specialize in the high-specificity ICD-10 coding required for sports injuries. Med Billing 360 manages the separate workflows for workers\' comp and auto cases, ensuring your joint injections are coded by size and your concussion evaluations are fully captured.',
    ctaMetric: 'ICD-10 injury specificity'
  },
  {
    id: 'teleradiology',
    name: 'Teleradiology',
    description: 'Remote interpretation requires modifier 26 (Professional Component only). The interpreting radiologist never touches the equipment, so TC is billed by the facility. Wrong modifier = denial.',
    details: ['Remote reading services', 'Final reports', 'Preliminary reads', '24/7 coverage billing'],
    whyDifferent: [
      'Credentialing across multiple states is a major licensing and billing complexity.',
      'Over-read vs. primary interpretation distinction affects how claims are handled.',
      'Multiple site contracts require tracking different fee schedules and payer mixes.',
      'PACS and technology infrastructure costs are significant but not separately billable.'
    ],
    whatGetsDenied: [
      'TC billed by remote interpreter (should be 26 only)',
      'Out-of-state licensing issues',
      'Over-read vs. primary interpretation confusion',
      'Multiple site contract billing errors'
    ],
    howWeSolveIt: 'Med Billing 360 manages the multi-state credentialing and licensing maze for teleradiology groups. We ensure every remote read is billed with the correct professional component modifier and track site-specific fee schedules to ensure your contract rates are being met.',
    ctaMetric: 'multi-state credentialing compliance'
  },
  {
    id: 'urology',
    name: 'Urology',
    description: 'Urodynamic testing (51726-51741) involves multiple components that must be correctly identified and coded — simple vs. complex cystometrogram, uroflowmetry, EMG, and pressure-flow studies.',
    details: ['Cystoscopies', 'Prostate procedures', 'Kidney stone treatments', 'Urodynamic testing'],
    whyDifferent: [
      'In-office procedures (cystoscopy, stent removal) have specific facility rate differentials.',
      'PSA screening and prostate biopsy have strict medical necessity requirements for Medicare.',
      'Robotic surgery (da Vinci) conversion from open to robotic impacts facility fees.',
      'Bladder instillation and catheterization have specific coding for different agents.'
    ],
    whatGetsDenied: [
      'Urodynamic component coding errors',
      'In-office vs. facility rate mismatches',
      'Global period violations for surgical follow-up',
      'PSA screening not meeting coverage criteria'
    ],
    howWeSolveIt: 'We master the component coding for urodynamics and the facility/non-facility differentials for in-office urological procedures. Med Billing 360 ensures your PSA screenings meet Medicare\'s coverage criteria and manages the global periods for your complex surgical cases.',
    ctaMetric: 'urodynamic component recovery'
  },
  {
    id: 'wound-care',
    name: 'Wound Care',
    description: 'Debridement coding (97597-97598) requires precise wound measurement. Total wound surface area in square centimeters determines the code and units. Missing measurements = automatic denial.',
    details: ['Wound debridement', 'Negative pressure therapy', 'Skin substitutes', 'Hyperbaric oxygen therapy'],
    whyDifferent: [
      'Skin substitute application codes (15271-15278) have rapidly expanding product lists.',
      'Negative pressure wound therapy (NPWT) involves both application and DME components.',
      'Hyperbaric oxygen (HBOT) requires documented failed conservative treatment.',
      'Multi-layer compression bandaging has specific technique and documentation requirements.'
    ],
    whatGetsDenied: [
      'Missing wound measurements (size, depth, location)',
      'Skin substitute not covered by specific payer',
      'HBOT without failed conservative treatment documentation',
      'Debridement frequency limits exceeded'
    ],
    howWeSolveIt: 'Med Billing 360 ensures your wound measurements are meticulously captured to support debridement and skin substitute claims. We manage the prior authorization for HBOT and NPWT, ensuring that failed conservative treatment is documented to satisfy payer requirements.',
    ctaMetric: 'wound measurement documentation compliance'
  }
];
