// ==========================================================================
// Air Purifier & Humidifier Maintenance Service - Consolidated Page Data
// ==========================================================================

const seoData = {
  title: "Air Purifier Repair and Humidifier Maintenance Service in Dubai",
  description:
    "Get reliable air purifier repair and services in Dubai. FAJ offers deep cleaning, filter changes, sensor fixes, & AMC plans. Book fast and breathe cleaner air.",
  keywords:
    "Air purifier repair Dubai, humidifier repair Dubai, air purifier maintenance service, HEPA filter replacement Dubai, Dyson air purifier repair, Philips air purifier service",
  author: "FAJ Technical Services L.L.C",
  businessName:
    "Air Purifier and Humidifier Maintenance Service Near You in Dubai - FAJ Technical Services L.L.C",
  url: "https://www.fajservices.ae/services/home-appliances-repair/air-purifier-and-humidifier/",
  canonical:
    "https://www.fajservices.ae/services/home-appliances-repair/air-purifier-and-humidifier/",
  image: "https://imagedelivery.net/7jVKF8FS0aEmjeSSRZqLyA/fajteam/public",
  serviceType: [
    "Air Purifier Repair",
    "Humidifier Maintenance",
    "HEPA & Carbon Filter Replacement",
    "Air Quality Sensor Calibration",
    "Deep Cleaning & Sanitization",
  ],
  areaServed: ["Dubai", "Sharjah", "Abu Dhabi"],
  breadcrumbs: [
    { name: "Home", url: "https://www.fajservices.ae/" },
    { name: "Services", url: "https://www.fajservices.ae/services/" },
    {
      name: "Home Appliances Repair",
      url: "https://www.fajservices.ae/services/home-appliances-repair/",
    },
    {
      name: "Air Purifier and Humidifier Maintenance",
      url: "https://www.fajservices.ae/services/home-appliances-repair/air-purifier-and-humidifier/",
    },
  ],
};

const contactData = {
  phone: "97143300002",
  phoneDisplay: "+971 4 330 0002",
  whatsapp: "971507464712",
  email: "info@fajservices.ae",
  address: "Warehouse 2, 18B Street, Al Quoz Industrial Area 4, Dubai, UAE",
};

const heroData = {
  id: "air-purifier-hero",
  title: "Air Purifier Repair - Humidifier Maintenance Service Near You in Dubai",
  paragraphs: [
    "Are you experiencing a problem with your air purifier, such as clogged filters, improper placement, or lingering smells and gases?",
    "We offer fast and reliable air purifier repair, humidifier service and dehumidifier maintenance near you in Dubai, UAE",
    "Our certified technicians guarantee quality repairs, and we provide 24/7 online booking for your comfort. Contact our Support Service Center today!",
  ],
  image: {
    id: "home-appliances-repair-new-design-images/air-purifier-service",
    src: "/img/home-appliances-repair-new-design-images/air-purifier-service.webp",
    alt: "Air Purifier Repair - Humidifier Maintenance Service Near You in Dubai",
    position: "center center",
  },
  contentWidth: "52%",
  primaryActionLabel: "Book An Appointment",
};

const pricingData = {
  id: "air-purifier-pricing",
  eyebrow: "TRANSPARENT SERVICE OPTIONS",
  title: "Air Purifier and Humidifier Inspection, Repair & Maintenance Prices",
  description:
    "Choose a starting service based on your air purifier or humidifier unit. Final quotations depend on brand, model, filter type, and required repair work.",
  pricePrefix: "Starting from",
  actionLabel: "Book Now",
  items: [
    {
      badge: "Technical Diagnosis",
      title: "Air Purifier and Humidifier Inspection",
      price: "AED 70",
      description:
        "Is your air purifier or humidifier having a problem with the pre-filter, vent, sensor, control, or bad smell? Call us now for a diagnosis!",
      popup: {
        title: "Air Purifier and Humidifier Inspection scope of work",
        sections: [
          {
            items: [
              "Pre-filter, air vent, and airflow inspection",
              "PM2.5, VOC, and humidity sensor testing",
              "Control panel & power supply fault diagnosis",
              "Bad smell / odor source & filter evaluation",
              "Detailed repair quotation via call, WhatsApp, or email",
            ],
          },
          {
            label: "Excluded",
            text: "Cost of replacement HEPA/carbon filters, spare parts, and doorstep pickup/delivery if requested.",
          },
          {
            label: "Terms & Conditions",
            text: "*Starting from AED 70 workshop technical inspection fee applies based on model and capacity.",
          },
        ],
      },
    },
    {
      badge: "50-Day Warranty",
      title: "Air Purifier and Humidifier Repair Price",
      price: "AED 230",
      description:
        "If you notice a burning smell, no power, an electronic issue, or that your air purifier or humidifier is not working, call now for repair.",
      popup: {
        title: "Air Purifier and Humidifier Repair scope of work",
        sections: [
          {
            items: [
              "Burning smell, short circuit & thermal fuse repair",
              "No power, power supply & main PCB electronic repair",
              "Fan motor bearing servicing or motor replacement",
              "Ultrasonic mist module, float switch & sensor repair",
              "Full safety and continuous run testing",
            ],
          },
          {
            label: "Excluded",
            text: "Cost of proprietary replacement boards or OEM motor assemblies where required.",
          },
          {
            label: "Terms & Conditions",
            text: "*Starting from AED 230 depending on unit size, model, and electronic/motor fault.",
          },
        ],
      },
    },
    {
      badge: "Deep Sanitization",
      title: "Air Purifier and Humidifier Maintenance Price",
      price: "AED 280",
      description:
        "Maintain your air purifier or humidifier regularly with our expert technicians to stop unnecessary breakdowns and save money.",
      popup: {
        title: "Air Purifier and Humidifier Maintenance scope of work",
        sections: [
          {
            items: [
              "Preventive internal chamber & air duct cleaning",
              "Pre-filter wash and HEPA / activated carbon filter replacement",
              "Humidifier water tank, transducer, and wick descaling",
              "Antibacterial sanitization to stop odors and breakdowns",
              "Post-maintenance airflow, mist, and noise check",
            ],
          },
          {
            label: "Excluded",
            text: "Cost of new OEM HEPA or activated carbon filter cartridges.",
          },
          {
            label: "Terms & Conditions",
            text: "*Starting from AED 280; includes preventive cleaning and full performance check.",
          },
        ],
      },
    },
  ],
};

const commonProblemsData = {
  id: "air-purifier-common-problems",
  eyebrow: "COMMON ISSUES WE FIX",
  title: "Common Air Purifier & Humidifier Problems",
  description:
    "If your air purifier or humidifier is showing any of these warning signs, our trained technicians can diagnose and restore peak performance.",
  items: [
    {
      title: "Clogged or Saturated Filters",
      description:
        "Blocked HEPA and activated carbon filters restrict airflow, reduce dust capture, and strain the fan motor.",
    },
    {
      title: "Lingering Odors & Gases",
      description:
        "Musty smells, smoke, or chemical odors caused by expired carbon filters, mold inside ducts, or dirty humidifier tanks.",
    },
    {
      title: "Faulty Air Quality & Humidity Sensors",
      description:
        "Inaccurate PM2.5 readings, stuck indicator lights, or auto-mode failing to adjust fan speed or mist output.",
    },
    {
      title: "Weak Airflow or Noisy Fan Motor",
      description:
        "Worn motor bearings, dust-packed impellers, or failing capacitors causing rattling sounds and poor circulation.",
    },
    {
      title: "Humidifier Not Producing Mist",
      description:
        "Calcified ultrasonic transducers, faulty piezoelectric discs, or blocked mist nozzles from Dubai hard water buildup.",
    },
    {
      title: "Water Leaks & Tank Errors",
      description:
        "Damaged rubber seals, stuck float sensors, or cracked reservoirs causing puddles and false empty-tank alerts.",
    },
    {
      title: "No Power or PCB Faults",
      description:
        "Blown thermal fuses, damaged power adapters, or control board faults preventing the unit from turning on.",
    },
    {
      title: "Display & Wi-Fi Connectivity Issues",
      description:
        "Unresponsive touch panels, filter-reset errors, or smart app pairing failures on modern purifiers.",
    },
  ],
};

const whyChooseUsData = {
  id: "air-purifier-why-choose-us",
  eyebrow: "WHY CHOOSE FAJ",
  title: "CHOOSE US FOR RELIABLE, EXCEPTIONAL SERVICE TAILORED TO YOUR NEEDS!",
  items: [
    {
      icon: "clock",
      title: "Fast Turnaround & Same-Day Support",
      description:
        "Quick workshop diagnostics and doorstep pickup/delivery across Dubai so your indoor air stays clean without long downtime.",
    },
    {
      icon: "wrench",
      title: "Certified Appliance Technicians",
      description:
        "Experienced specialists trained on Dyson, Philips, Blueair, Coway, Levoit, Xiaomi, Honeywell, and commercial purifiers.",
    },
    {
      icon: "shield",
      title: "2-Month Service & 3-Month Parts Warranty",
      description:
        "Every repair is backed by our standard service and parts warranty for complete peace of mind.",
    },
    {
      icon: "check",
      title: "Deep Sanitization & Descaling",
      description:
        "We eliminate trapped allergens, bacteria, and mineral scale inside air ducts and humidifier water chambers.",
    },
    {
      icon: "award",
      title: "Genuine & High-Grade Filters",
      description:
        "Properly fitted HEPA H13/H14 and activated carbon filters to restore original filtration efficiency.",
    },
    {
      icon: "verified",
      title: "24/7 Online Booking & AMC Plans",
      description:
        "Schedule a one-time service anytime or protect multiple home and office units with an annual maintenance contract.",
    },
  ],
};

const processData = {
  id: "air-purifier-process",
  eyebrow: "HOW IT WORKS",
  title: "Simple 3-Step Air Purifier & Humidifier Service Process",
  description:
    "From booking to clean indoor air, our service workflow is fast, transparent, and hassle-free.",
  items: [
    {
      title: "Book Your Service Online or via WhatsApp",
      description:
        "Share your air purifier or humidifier brand, model, and issue to confirm your appointment slot.",
    },
    {
      title: "Workshop Drop-Off or Doorstep Pickup",
      description:
        "Drop off your unit at our Al Quoz workshop or request convenient doorstep collection anywhere in Dubai.",
    },
    {
      title: "Cleaning, Repair & Air Quality Testing",
      description:
        "Our technicians clean internal chambers, replace/repair faulty parts, and verify airflow and sensor accuracy before return.",
    },
  ],
};

const benefitsData = {
  id: "air-purifier-benefits",
  eyebrow: "KEY BENEFITS",
  title: "Benefits of Regular Air Purifier & Humidifier Maintenance in Dubai",
  description:
    "Dubai's fine desert dust and year-round indoor AC usage put heavy load on air purifiers and humidifiers. Routine servicing keeps your indoor environment healthy.",
  items: [
    {
      icon: "shield",
      title: "Cleaner, Allergen-Free Air",
      description:
        "Fresh HEPA filters and sanitized air paths capture fine dust, pollen, pet dander, and airborne bacteria effectively.",
    },
    {
      icon: "bolt",
      title: "Restored Airflow & Quiet Operation",
      description:
        "Dust-free fan blades and lubricated motor bearings deliver strong air circulation without distracting noise.",
    },
    {
      icon: "check",
      title: "Odor & Gas Elimination",
      description:
        "Serviced activated carbon media and clean humidifier tanks remove cooking smells, VOCs, and musty odors.",
    },
    {
      icon: "clock",
      title: "Longer Appliance Lifespan",
      description:
        "Preventing filter clogs and scale buildup protects the motor and ultrasonic transducer from premature burnout.",
    },
    {
      icon: "wrench",
      title: "Lower Energy Consumption",
      description:
        "Clean filters let air pass freely so the fan motor draws less power while maintaining target air quality.",
    },
    {
      icon: "award",
      title: "Balanced Indoor Humidity",
      description:
        "A descaled, calibrated humidifier maintains healthy moisture levels in air-conditioned rooms without white dust.",
    },
  ],
};

const termsData = {
  id: "air-purifier-terms",
  eyebrow: "SERVICE TERMS & WARRANTY",
  title: "Express & Emergency Air Purifier & Humidifier Repair Service Near Me",
  lead: "TERMS & CONDITIONS: *There is a technical inspection fee that applies. Drop off the unit at the FAJ Workshop. The Air Purifier and Humidifier technical inspection price starts from AED 65 and changes based on the capacity, model, and type of unit for each diagnosis. This price does not include repair, replacements, filters, parts, or materials. Doorstep service available: We provide pick-up and drop-off delivery services upon request, and additional costs will apply.",
  paragraphs: [
    "CHOOSE FAJ FOR YOUR PEACE OF MIND",
    "We provide 2-month repair warranty and 3-month parts warranty as standard.",
  ],
};

const faqsData = {
  id: "air-purifier-faqs",
  eyebrow: "HAVE QUESTIONS?",
  title: "Air Purifier & Humidifier Maintenance FAQs",
  description:
    "Answers to common questions about air purifier repair, filter replacement, and humidifier servicing in Dubai.",
  items: [
    {
      question: "How often should air purifier filters be cleaned or replaced in Dubai?",
      answer:
        "Due to fine desert dust in Dubai, washable pre-filters should be cleaned every 2 to 4 weeks, while HEPA and activated carbon filters typically need replacement every 6 to 12 months depending on usage and indoor air quality.",
    },
    {
      question: "Why is my air purifier blowing a bad or musty smell?",
      answer:
        "Lingering odors usually mean the activated carbon filter is saturated, moisture or mold has built up inside the housing, or dust has accumulated on internal fan blades. A deep internal cleaning and carbon filter replacement resolves this.",
    },
    {
      question: "Why did my humidifier stop producing mist?",
      answer:
        "In Dubai, mineral deposits from tap water frequently coat the ultrasonic transducer disc or clog the mist nozzle. Other causes include a stuck float switch, faulty power board, or worn fan. Descaling and component testing usually restore mist output.",
    },
    {
      question: "Which air purifier and humidifier brands do you repair?",
      answer:
        "We service major domestic and commercial brands including Dyson, Philips, Blueair, Coway, Levoit, Xiaomi, Honeywell, Sharp, Daikin, Winix, Boneco, and Stadler Form.",
    },
    {
      question: "Do you offer pickup and drop-off or workshop service?",
      answer:
        "Yes. You can drop off your unit at our Al Quoz Industrial Area 4 workshop in Dubai for a lower inspection fee, or book our doorstep pickup and delivery service anywhere in Dubai.",
    },
    {
      question: "Is there a warranty on air purifier and humidifier repairs?",
      answer:
        "Yes, FAJ Technical Services provides a standard 2-month service warranty and 3-month warranty on replaced parts.",
    },
  ],
  cta: {
    title: "Still Need Assistance?",
    description: "Our professional technical team is ready to help!",
    phone: "971507464712",
    phoneDisplay: "+971 50 746 4712",
  },
};

const testimonialsData = {
  id: "air-purifier-reviews",
  eyebrow: "Customer Testimonials",
  title: "What Our Clients Say",
  description:
    "Customer feedback from air purifier, humidifier, and small home appliance repair services across Dubai.",
  items: [
    {
      icon: "award",
      title: "Sarah Al Mansoori",
      subtitle: "Dubai Marina",
      description:
        "FAJ cleaned and repaired our Dyson air purifier after it started showing sensor errors and weak airflow. Works like brand new now!",
    },
    {
      icon: "award",
      title: "Daniel Mathews",
      subtitle: "Jumeirah",
      description:
        "Quick workshop turnaround for our Philips humidifier and air purifier. Transparent inspection fee and great communication on WhatsApp.",
    },
    {
      icon: "award",
      title: "Fatima Hassan",
      subtitle: "Downtown Dubai",
      description:
        "Our Blueair unit had a loud rattling fan and musty odor. The technician deep-cleaned the chamber, replaced the filters, and eliminated the smell completely.",
    },
    {
      icon: "award",
      title: "Rohan Nair",
      subtitle: "Business Bay",
      description:
        "Booked online and used their pickup service for two office air purifiers. Very professional team and fair pricing.",
    },
  ],
};

const blogsData = {
  id: "air-purifier-blogs",
  eyebrow: "NEWS & UPDATES",
  title: "EXPERT APPLIANCE CARE & HOUSEHOLD MAINTENANCE GUIDES",
  description:
    "Helpful insights and maintenance recommendations from Dubai's trusted appliance specialists.",
  items: [
    {
      image: "How-to-Ensure",
      title:
        "How to Ensure a Safe, Successful Installation and Upgradation of Appliances",
      subtitle: "Admin • 5 Comments",
      description:
        "Learn how to ensure safe and successful installation and upgradation of specialized electrical appliances with expert technician guidance.",
      href: "/blog/safe-successful-kitchen-appliance-installation/",
      actionLabel: "Read Article",
    },
    {
      image: "blogs/gas-cooker",
      title: "The Gas Cooker: A Reliable Appliance for Modern Kitchens",
      subtitle: "Admin • 5 Comments",
      description:
        "The gas cooker is well-known and dependable among kitchen appliances. Explore its features, benefits, and safety aspects for modern kitchens.",
      href: "/blog/the-gas-cooker-a-reliable-appliance-for-modern-kitchens/",
      actionLabel: "Read Article",
    },
    {
      image: "How-to-Clean-Your-Oven",
      title: "How to Clean Your Oven: Tips for Domestic and Commercial Kitchens",
      subtitle: "Admin • 5 Comments",
      description:
        "Discover expert tips and proven methods for cleaning appliances, removing tough grease, and keeping equipment in pristine condition.",
      href: "/blog/how-to-clean-your-oven/",
      actionLabel: "Read Article",
    },
  ],
  footer: {
    parts: [
      "Explore more expert tips, appliance maintenance guides, and care advice in our blog. ",
      {
        text: "View All Articles →",
        strong: true,
        href: "/blogs/",
      },
    ],
  },
};

const bookingData = {
  id: "book-service",
  eyebrow: "BOOK YOUR SERVICE",
  title: "Book Air Purifier & Humidifier Service",
  description:
    "Schedule your air purifier repair, deep cleaning, filter replacement, or humidifier maintenance appointment in Dubai.",
  submitLabel: "Book Now",
  successMessage:
    "Your booking details are ready. Continue in the WhatsApp window to send your request.",
  defaultService: "Air Purifier and Humidifier Maintenance",
  locations: ["Dubai", "Sharjah", "Abu Dhabi"],
  fields: {
    name: { label: "Full name", placeholder: "e.g. John Doe" },
    phone: { label: "Phone number (UAE)", placeholder: "e.g. +971 50 123 4567" },
    location: { label: "Service location / city" },
    date: { label: "Preferred appointment date" },
  },
  modal: {
    eyebrow: "Book service / request quote",
    description:
      "Enter your details and continue through WhatsApp to request air purifier or humidifier inspection, cleaning, or repair.",
    submitLabel: "Continue with booking request",
    closeLabel: "Close booking dialog",
  },
  messageGreeting:
    "Hello FAJ Technical Services, I would like to book air purifier / humidifier service:",
  messageLabels: {
    name: "Name",
    phone: "Phone",
    location: "Location",
    date: "Preferred date",
    page: "Page",
  },
};

export {
  seoData,
  contactData,
  heroData,
  pricingData,
  commonProblemsData,
  whyChooseUsData,
  processData,
  benefitsData,
  termsData,
  faqsData,
  testimonialsData,
  blogsData,
  bookingData,
};

const airPurifierHumidifierData = {
  seo: seoData,
  contact: contactData,
  hero: heroData,
  pricing: pricingData,
  commonProblems: commonProblemsData,
  whyChooseUs: whyChooseUsData,
  process: processData,
  benefits: benefitsData,
  terms: termsData,
  faqs: faqsData,
  testimonials: testimonialsData,
  blogs: blogsData,
  booking: bookingData,
};

export default airPurifierHumidifierData;
