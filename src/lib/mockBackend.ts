"use client";

const MOCK_DB_KEY = "letslive_franchise_mock_db_v2";

interface MockStaff {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  department: "sales" | "ops" | "both";
  activeLeadsCount: number;
  isActive: boolean;
  createdAt: string;
}

interface MockDb {
  staff: MockStaff[];
  destinations: any[];
  packages: any[];
  enquiries: any[];
  bookings: any[];
  operations: any[];
  vendors: any[];
  financeApprovals: any[];
  gallery: any[];
  users: any[];
  activityLogs: any[];
  targets: Record<string, any>;
}

function plusDays(n: number) {
  return new Date(Date.now() + n * 86400000).toISOString();
}

function minusDays(n: number) {
  return new Date(Date.now() - n * 86400000).toISOString();
}

function createInitialMockDb(): MockDb {
  const now = new Date();
  const todayIso = now.toISOString();

  const staff: MockStaff[] = [
    {
      _id: "st-fr-1",
      firstName: "Rohan",
      lastName: "Deshmukh",
      email: "owner@partner.letslivetours.com",
      role: "admin",
      department: "both",
      activeLeadsCount: 2,
      isActive: true,
      createdAt: "2026-01-10T09:00:00Z",
    },
    {
      _id: "st-fr-2",
      firstName: "Sneha",
      lastName: "Kulkarni",
      email: "manager@partner.letslivetours.com",
      role: "sales-manager",
      department: "sales",
      activeLeadsCount: 3,
      isActive: true,
      createdAt: "2026-02-01T09:00:00Z",
    },
    {
      _id: "st-fr-3",
      firstName: "Aarav",
      lastName: "Joshi",
      email: "staff@partner.letslivetours.com",
      role: "sales-staff",
      department: "sales",
      activeLeadsCount: 1,
      isActive: true,
      createdAt: "2026-03-12T09:00:00Z",
    },
    {
      _id: "st-fr-4",
      firstName: "Meera",
      lastName: "Patil",
      email: "ops@partner.letslivetours.com",
      role: "ops-staff",
      department: "ops",
      activeLeadsCount: 0,
      isActive: true,
      createdAt: "2026-04-05T09:00:00Z",
    },
  ];

  const destinations = [
    {
      _id: "dest-vn",
      name: "Vietnam",
      slug: "vietnam",
      country: "Vietnam",
      isFeatured: true,
      approvalStatus: "approved",
      heroImage: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80",
      description: "Hanoi, Halong Bay, Da Nang & Phu Quoc.",
    },
    {
      _id: "dest-id",
      name: "Bali",
      slug: "bali",
      country: "Indonesia",
      isFeatured: true,
      approvalStatus: "approved",
      heroImage: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
      description: "Ubud villas, Kuta beaches & Nusa Penida.",
    },
    {
      _id: "dest-km",
      name: "Kashmir",
      slug: "kashmir",
      country: "India",
      isFeatured: true,
      approvalStatus: "approved",
      heroImage: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?w=800&q=80",
      description: "Srinagar houseboats, Gulmarg & Pahalgam.",
    },
    {
      _id: "dest-ae",
      name: "Dubai",
      slug: "dubai",
      country: "UAE",
      isFeatured: false,
      approvalStatus: "approved",
      heroImage: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
      description: "Burj Khalifa, Desert Safari & Marina Cruise.",
    },
    {
      _id: "dest-th",
      name: "Thailand",
      slug: "thailand",
      country: "Thailand",
      isFeatured: false,
      approvalStatus: "approved",
      heroImage: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&q=80",
      description: "Phuket, Krabi, Bangkok & Pattaya.",
    },
  ];

  const packages = [
    {
      _id: "pkg-fr-1",
      name: "Vietnam 6N 7D — Hanoi, Halong Bay Cruise, Da Nang & Ba Na Hills",
      slug: "vietnam-6n-7d-highlights",
      destination: destinations[0],
      price: 56500,
      priceUnit: "person",
      duration: { nights: 6, days: 7 },
      isCustom: false,
      isFeatured: true,
      showOnDestination: true,
      approvalStatus: "approved",
      isInternational: true,
      visaIncluded: true,
      flightsIncluded: false,
      heroImage: destinations[0].heroImage,
      description: "White-label cloned HQ bestseller package with 4-star stays and overnight Halong Bay cruise.",
      inclusions: ["4-Star Stays with Daily Breakfast", "Overnight Halong Bay Cruise", "Ba Na Hills Golden Bridge Cable Car", "Private Airport & City Transfers"],
      exclusions: ["International Airfare", "Personal Expenses", "5% GST & TCS as applicable"],
      itinerary: [
        { day: 1, title: "Arrive Hanoi · Half-Day City Orientation", description: "Airport pickup & check-in to 4-star hotel in Hanoi Old Quarter.", meals: ["Dinner"], activities: [{ title: "Hanoi Old Quarter Cyclo Tour" }] },
        { day: 2, title: "Hanoi → Halong Bay Overnight Cruise", description: "Scenic drive to Halong Bay and board luxury cruise.", meals: ["Breakfast", "Lunch", "Dinner"], activities: [{ title: "Sung Sot Cave & Titop Island" }] },
      ],
      stays: [{ city: "Hanoi", nights: 2, hotelName: "Tirant Hotel / Similar", category: "4 Star", roomType: "Deluxe" }],
    },
    {
      _id: "pkg-fr-2",
      name: "Bali 5N 6D | Kuta & Ubud — From Sacred Sites to Beach Side",
      slug: "bali-5n-6d-kuta-ubud",
      destination: destinations[1],
      price: 46000,
      priceUnit: "person",
      duration: { nights: 5, days: 6 },
      isCustom: false,
      isFeatured: true,
      showOnDestination: true,
      approvalStatus: "approved",
      isInternational: true,
      visaIncluded: false,
      flightsIncluded: false,
      heroImage: destinations[1].heroImage,
      description: "Honeymoon & family special covering Ubud private pool villa + Kuta beachfront resort.",
      inclusions: ["Private Pool Villa in Ubud (2N)", "Beach Resort in Kuta (3N)", "Nusa Penida West Island Day Trip"],
      exclusions: ["Flights", "Indonesia Visa on Arrival"],
      itinerary: [{ day: 1, title: "Arrive Bali · Ubud Transfer", description: "Private pickup from Ngurah Rai Airport.", meals: [], activities: [] }],
      stays: [{ city: "Ubud", nights: 2, hotelName: "Alaya Resort Ubud / Similar", category: "4 Star", roomType: "Deluxe" }],
    },
    {
      _id: "pkg-fr-3",
      name: "Kashmir Paradise 5N 6D — Srinagar Houseboat, Gulmarg & Pahalgam",
      slug: "kashmir-paradise-5n-6d",
      destination: destinations[2],
      price: 27999,
      priceUnit: "person",
      duration: { nights: 5, days: 6 },
      isCustom: false,
      isFeatured: false,
      showOnDestination: true,
      approvalStatus: "approved",
      isInternational: false,
      visaIncluded: false,
      flightsIncluded: false,
      heroImage: destinations[2].heroImage,
      description: "Domestic classic covering Dal Lake, Gulmarg, Pahalgam & Sonmarg.",
      inclusions: ["1N Deluxe Houseboat + 4N Hotels", "Innova Crysta All-Inclusive", "1 Hr Shikara Ride"],
      exclusions: ["Gulmarg Gondola Tickets", "Union Cab at Pahalgam"],
      itinerary: [{ day: 1, title: "Srinagar Airport Arrival & Shikara", description: "Transfer to Dal Lake Deluxe Houseboat.", meals: ["Dinner"], activities: [] }],
      stays: [{ city: "Srinagar", nights: 3, hotelName: "Hotel Blooming Dale / Similar", category: "3 Star", roomType: "Deluxe" }],
    },
    {
      _id: "itin-fr-1",
      name: "Custom Proposal: Ananya Deshpande — Vietnam 6N Family Trip",
      slug: "custom-ananya-vietnam-6n",
      destination: destinations[0],
      price: 58000,
      priceUnit: "person",
      duration: { nights: 6, days: 7 },
      isCustom: true,
      isFeatured: false,
      showOnDestination: false,
      approvalStatus: "approved",
      isInternational: true,
      heroImage: destinations[0].heroImage,
      description: "Tailor-made 6N Vietnam quote prepared for Mrs. Ananya Deshpande (4 Adults).",
      inclusions: ["4-Star Central Hotels", "Private AC Van Transfers", "Indian Dinners option in Hanoi & Da Nang"],
      exclusions: ["Return International Flights"],
      itinerary: [
        { day: 1, title: "BOM → Hanoi Arrival", description: "Meet & greet at Noi Bai Airport.", meals: ["Dinner"], activities: [] },
      ],
      stays: [],
    },
  ];

  const bookings: any[] = [
    {
      _id: "bk-fr-1",
      bookingId: "FR-2026-0041",
      brand: "apex",
      user: { firstName: "Ananya", lastName: "Deshpande", email: "ananya.d@example.com", phone: "+91 98220 11882" },
      primaryTraveller: {
        firstName: "Ananya",
        lastName: "Deshpande",
        email: "ananya.d@example.com",
        phone: "+91 98220 11882",
        panCard: "ABCDE1234F",
      },
      travellers: { adults: 2, children: 0, infants: 0 },
      travellersDetails: [
        { firstName: "Ananya", lastName: "Deshpande", type: "adult", age: 34, gender: "female" },
        { firstName: "Raghav", lastName: "Deshpande", type: "adult", age: 36, gender: "male" },
      ],
      package: packages[0],
      destination: destinations[0],
      packageName: packages[0].name,
      travelDate: plusDays(12),
      returnDate: plusDays(18),
      pax: 2,
      totalAmount: 113000,
      paidAmount: 113000,
      bookingStatus: "confirmed",
      paymentStatus: "paid",
      paymentFinanceStatus: "approved",
      createdAt: minusDays(5),
    },
    {
      _id: "bk-fr-2",
      bookingId: "FR-2026-0042",
      brand: "apex",
      user: { firstName: "Vivek", lastName: "Kulkarni", email: "vivek.k@example.com", phone: "+91 98450 22991" },
      primaryTraveller: {
        firstName: "Vivek",
        lastName: "Kulkarni",
        email: "vivek.k@example.com",
        phone: "+91 98450 22991",
        panCard: "PQRST9876K",
      },
      travellers: { adults: 2, children: 0, infants: 0 },
      travellersDetails: [
        { firstName: "Vivek", lastName: "Kulkarni", type: "adult", age: 29, gender: "male" },
        { firstName: "Neha", lastName: "Kulkarni", type: "adult", age: 28, gender: "female" },
      ],
      package: packages[1],
      destination: destinations[1],
      packageName: packages[1].name,
      travelDate: plusDays(5),
      returnDate: plusDays(10),
      pax: 2,
      totalAmount: 96000,
      paidAmount: 48000,
      bookingStatus: "staff-confirmed",
      paymentStatus: "partial",
      paymentFinanceStatus: "pending_approval",
      createdAt: minusDays(2),
    },
    {
      _id: "bk-fr-3",
      bookingId: "FR-2026-0043",
      brand: "apex",
      user: { firstName: "Siddharth", lastName: "Bhosale", email: "siddharth.b@example.com", phone: "+91 99210 77441" },
      primaryTraveller: {
        firstName: "Siddharth",
        lastName: "Bhosale",
        email: "siddharth.b@example.com",
        phone: "+91 99210 77441",
        panCard: "LMNOP5544Q",
      },
      travellers: { adults: 4, children: 1, infants: 0 },
      travellersDetails: [],
      package: packages[2],
      destination: destinations[2],
      packageName: packages[2].name,
      travelDate: plusDays(22),
      returnDate: plusDays(27),
      pax: 5,
      totalAmount: 132000,
      paidAmount: 30000,
      bookingStatus: "pending",
      paymentStatus: "partial",
      paymentFinanceStatus: "none",
      createdAt: minusDays(1),
    },
  ];

  const enquiries: any[] = [
    {
      _id: "enq-fr-1",
      type: "general",
      enquiryId: "ENQ-FR-00101",
      firstName: "Pooja",
      lastName: "Sawant",
      email: "pooja.sawant@example.com",
      phone: "+91 98230 91204",
      destination: "Vietnam",
      package: packages[0],
      packageName: "Vietnam 6N 7D — Hanoi, Halong Bay & Da Nang",
      linkedItineraries: [packages[0]],
      travelDate: plusDays(35),
      travellerCount: 4,
      adultCount: 4,
      childCount: 0,
      infantCount: 0,
      budget: 230000,
      source: "instagram",
      channel: "Apex Instagram Ad",
      status: "new",
      priority: "high",
      assignedTo: staff[1],
      followUpDate: todayIso,
      followUpNotes: "Share cloned Vietnam 6N PDF & flight add-on option",
      message: "Looking for Vietnam 6N trip from Pune/Mumbai with Halong cruise for 4 adults.",
      notes: [
        { _id: "n-1", text: "Customer wants 4-star central Hanoi hotel.", by: { firstName: "Sneha", lastName: "Kulkarni" }, date: minusDays(1) },
      ],
      callLog: [],
      dnpCount: 0,
      tags: ["Vietnam Reels", "4 Adults"],
      createdAt: todayIso,
      updatedAt: todayIso,
    },
    {
      _id: "enq-fr-2",
      type: "general",
      enquiryId: "ENQ-FR-00102",
      firstName: "Karanveer",
      lastName: "Singh",
      email: "karanveer.s@example.com",
      phone: "+91 98112 44019",
      destination: "Bali",
      packageName: "Bali 5N 6D Honeymoon",
      linkedItineraries: [packages[1]],
      travelDate: plusDays(28),
      travellerCount: 2,
      adultCount: 2,
      childCount: 0,
      infantCount: 0,
      budget: 95000,
      source: "whatsapp",
      channel: "Apex Holidays",
      status: "whatsapp-sent",
      priority: "medium",
      assignedTo: staff[1],
      followUpDate: plusDays(1),
      followUpNotes: "Follow up on Ubud pool villa upgrade",
      message: "Honeymoon couple from Baner, Pune — looking for 2N Ubud private pool villa + 3N Seminyak.",
      notes: [],
      callLog: [
        { _id: "cl-2", outcome: "answered", duration: 5, notes: "Discussed Seminyak vs Kuta options.", by: { firstName: "Sneha", lastName: "Kulkarni" }, attemptedAt: minusDays(1) },
      ],
      dnpCount: 0,
      lastContactedAt: minusDays(1),
      tags: ["Honeymoon"],
      createdAt: minusDays(2),
      updatedAt: minusDays(1),
    },
    {
      _id: "enq-fr-3",
      type: "general",
      enquiryId: "ENQ-FR-00103",
      firstName: "Nikhil",
      lastName: "Patwardhan",
      email: "nikhil.p@example.com",
      phone: "+91 97640 88211",
      destination: "Dubai",
      packageName: "Dubai 4N 5D Luxury Explorer",
      linkedItineraries: [],
      travelDate: plusDays(42),
      travellerCount: 3,
      adultCount: 2,
      childCount: 1,
      infantCount: 0,
      budget: 145000,
      source: "phone",
      channel: "Walk-In Referral",
      status: "dnp",
      priority: "medium",
      assignedTo: staff[2],
      followUpDate: todayIso,
      followUpNotes: "Retry around 6 PM",
      message: "Needs Dubai Visa + Desert Safari + Burj Khalifa combo with Emirates flights.",
      notes: [],
      callLog: [
        { _id: "cl-3a", outcome: "dnp", notes: "No response.", by: { firstName: "Aarav", lastName: "Joshi" }, attemptedAt: minusDays(1) },
        { _id: "cl-3b", outcome: "dnp", notes: "Phone busy/unanswered.", by: { firstName: "Aarav", lastName: "Joshi" }, attemptedAt: todayIso },
      ],
      dnpCount: 2,
      tags: ["Family", "Dubai"],
      createdAt: minusDays(3),
      updatedAt: todayIso,
    },
    {
      _id: "enq-fr-4",
      type: "booking",
      enquiryId: "ENQ-FR-00104",
      firstName: "Ananya",
      lastName: "Deshpande",
      email: "ananya.d@example.com",
      phone: "+91 98220 11882",
      destination: "Vietnam",
      package: packages[0],
      packageName: packages[0].name,
      linkedItineraries: [packages[0], packages[3]],
      bookingRef: bookings[0],
      travelDate: plusDays(12),
      travellerCount: 2,
      adultCount: 2,
      childCount: 0,
      infantCount: 0,
      budget: 115000,
      source: "website",
      channel: "Apex Holidays",
      status: "converted",
      priority: "high",
      assignedTo: staff[0],
      message: "Booked Vietnam 6N package via Razorpay central link.",
      notes: [{ _id: "n-4", text: "100% paid via Razorpay link.", by: { firstName: "Rohan", lastName: "Deshmukh" }, date: minusDays(5) }],
      callLog: [
        { _id: "cl-4", outcome: "answered", duration: 8, notes: "Finalized booking FR-2026-0041.", by: { firstName: "Rohan", lastName: "Deshmukh" }, attemptedAt: minusDays(6) },
      ],
      dnpCount: 0,
      lastContactedAt: minusDays(5),
      tags: ["Converted"],
      createdAt: minusDays(8),
      updatedAt: minusDays(5),
    },
    {
      _id: "enq-fr-5",
      type: "general",
      enquiryId: "ENQ-FR-00105",
      firstName: "Rutuja",
      lastName: "Gokhale",
      email: "rutuja.g@example.com",
      phone: "+91 98901 33455",
      destination: "Thailand",
      packageName: "Phuket & Krabi 5N 6D (HQ Fulfilled)",
      linkedItineraries: [],
      travelDate: plusDays(20),
      travellerCount: 2,
      adultCount: 2,
      childCount: 0,
      infantCount: 0,
      budget: 82000,
      source: "facebook",
      channel: "Facebook Lead Form",
      status: "new",
      priority: "urgent",
      assignedTo: null,
      message: "Saw Phuket & Krabi ad — want quote with Novotel Karon or similar.",
      notes: [],
      callLog: [],
      dnpCount: 0,
      tags: ["Unassigned", "Facebook Lead"],
      createdAt: todayIso,
      updatedAt: todayIso,
    },
  ];

  const vendors = [
    {
      _id: "vnd-fr-1",
      name: "Apex Hanoi Local DMC",
      type: "dmc",
      contactPerson: "Minh Nguyen",
      phone: "+84 912 345 678",
      email: "ops@hanoilocal.example",
      city: "Hanoi",
      notes: "Franchisee's private Vietnam land DMC (isolated from HQ).",
    },
    {
      _id: "vnd-fr-2",
      name: "Bali Horizon Holidays",
      type: "hotel",
      contactPerson: "Wayan Putra",
      phone: "+62 812 3900 112",
      email: "res@balihorizon.example",
      city: "Denpasar / Ubud",
      notes: "Preferred Bali villa & day tour supplier.",
    },
    {
      _id: "vnd-fr-3",
      name: "Kailash Wheels Srinagar",
      type: "transport",
      contactPerson: "Tariq Ahmad",
      phone: "+91 94190 22334",
      email: "bookings@kailashwheels.example",
      city: "Srinagar",
      notes: "Innova Crysta fleet for Kashmir transfers.",
    },
  ];

  const operations: any[] = [
    {
      _id: "op-fr-1",
      operationId: "OP-FR-101",
      booking: bookings[0],
      bookings: [bookings[0]],
      customer: {
        name: "Ananya Deshpande",
        email: "ananya.d@example.com",
        phone: "+91 98220 11882",
        pax: 2,
        adults: 2,
        children: 0,
      },
      customers: [
        { name: "Ananya Deshpande", email: "ananya.d@example.com", phone: "+91 98220 11882", pax: 2, adults: 2, children: 0 },
      ],
      destination: "Vietnam",
      travelDates: { start: plusDays(12), end: plusDays(18) },
      salesperson: staff[0],
      assignedTo: staff[3],
      sellingPrice: 113000,
      effectiveSelling: 113000,
      totalReceived: 113000,
      pendingPayment: 0,
      totalVendorCost: 89000,
      visaCost: 4500,
      visaPaymentStatus: "paid",
      visaPaidAmount: 4500,
      insuranceCost: 0,
      insurancePaymentStatus: "pending",
      insurancePaidAmount: 0,
      miscCharges: [],
      grossProfit: 19500,
      profitPercentage: 17,
      incentiveAmount: 2500,
      status: "vendor-confirmed",
      createdAt: minusDays(5),
      transports: [
        {
          _id: "tr-101",
          type: "flight",
          title: "BOM → HAN / DAD → BOM VietJet Return",
          airline: "VietJet Air",
          flightNumber: "VJ 884",
          pnr: "FRVJ8842",
          vendorName: "B2B Air Portal",
          vendorCost: 42000,
          paidAmount: 42000,
          sellingPrice: 48000,
          paymentStatus: "paid",
          legs: [{ from: "Mumbai", to: "Hanoi", date: plusDays(12).slice(0, 10), departureTime: "01:15 AM", arrivalTime: "07:45 AM", vehicleType: "Flight" }],
        },
      ],
      accommodations: [
        {
          _id: "acc-101",
          hotelName: "Tirant Hotel Hanoi + Da Nang Beach Hotel",
          city: "Hanoi / Da Nang",
          checkIn: plusDays(12).slice(0, 10),
          checkOut: plusDays(18).slice(0, 10),
          rooms: 1,
          roomType: "Deluxe Double",
          mealPlan: "CP (Breakfast)",
          vendorName: "Apex Hanoi Local DMC",
          vendorCost: 31000,
          paidAmount: 31000,
          sellingPrice: 39000,
          paymentStatus: "paid",
        },
      ],
      activities: [
        {
          _id: "act-101",
          tripDay: "Day 2",
          date: plusDays(13).slice(0, 10),
          title: "Halong Bay Overnight Cruise + Golden Bridge Private Van",
          vendorName: "Apex Hanoi Local DMC",
          vendorCost: 16000,
          paidAmount: 10000,
          sellingPrice: 21500,
          paymentStatus: "partial",
          transfers: [],
        },
      ],
      customerPayments: [
        {
          _id: "cp-101",
          milestone: "Booking Advance (Razorpay)",
          amount: 55000,
          paidAmount: 55000,
          paymentStatus: "paid",
          paymentFinanceStatus: "approved",
          paymentMode: "Razorpay UPI",
          transactionId: "pay_Q8xK2194LmPz01",
          paidDate: minusDays(5),
        },
        {
          _id: "cp-102",
          milestone: "Balance Final Payment (Razorpay)",
          amount: 58000,
          paidAmount: 58000,
          paymentStatus: "paid",
          paymentFinanceStatus: "approved",
          paymentMode: "Razorpay Card",
          transactionId: "pay_Q8xK2194LmPz09",
          paidDate: minusDays(3),
        },
      ],
    },
    {
      _id: "op-fr-2",
      operationId: "OP-FR-102",
      booking: bookings[1],
      bookings: [bookings[1]],
      customer: {
        name: "Vivek Kulkarni",
        email: "vivek.k@example.com",
        phone: "+91 98450 22991",
        pax: 2,
        adults: 2,
        children: 0,
      },
      customers: [
        { name: "Vivek Kulkarni", email: "vivek.k@example.com", phone: "+91 98450 22991", pax: 2, adults: 2, children: 0 },
      ],
      destination: "Bali",
      travelDates: { start: plusDays(5), end: plusDays(10) },
      salesperson: staff[1],
      assignedTo: staff[3],
      sellingPrice: 96000,
      effectiveSelling: 96000,
      totalReceived: 48000,
      pendingPayment: 48000,
      totalVendorCost: 72000,
      visaCost: 0,
      insuranceCost: 0,
      miscCharges: [],
      grossProfit: 24000,
      profitPercentage: 25,
      status: "booked",
      createdAt: minusDays(2),
      transports: [],
      accommodations: [
        {
          _id: "acc-102",
          hotelName: "Alaya Resort Ubud (2N Pool Villa) + Truntum Kuta (3N)",
          city: "Bali",
          checkIn: plusDays(5).slice(0, 10),
          checkOut: plusDays(10).slice(0, 10),
          rooms: 1,
          roomType: "Pool Villa",
          mealPlan: "Breakfast",
          vendorName: "Bali Horizon Holidays",
          vendorCost: 54000,
          paidAmount: 25000,
          sellingPrice: 70000,
          paymentStatus: "partial",
        },
      ],
      activities: [
        {
          _id: "act-102",
          tripDay: "Day 3",
          date: plusDays(7).slice(0, 10),
          title: "Nusa Penida West Tour + Airport Transfers",
          vendorName: "Bali Horizon Holidays",
          vendorCost: 18000,
          paidAmount: 0,
          sellingPrice: 26000,
          paymentStatus: "pending",
          transfers: [],
        },
      ],
      customerPayments: [
        {
          _id: "cp-201",
          milestone: "50% Token Advance (Razorpay)",
          amount: 48000,
          paidAmount: 48000,
          paymentStatus: "paid",
          paymentFinanceStatus: "pending_approval",
          paymentMode: "Razorpay Netbanking",
          transactionId: "pay_Q9mN8832TzXa41",
          paidDate: minusDays(2),
        },
        {
          _id: "cp-202",
          milestone: "Pre-Departure Balance (50%)",
          amount: 48000,
          paidAmount: 0,
          paymentStatus: "pending",
          paymentFinanceStatus: "none",
          dueDate: plusDays(2),
        },
      ],
    },
  ];

  const financeApprovals = [
    {
      _id: "cp-201",
      type: "customer_payment",
      operationId: "OP-FR-102",
      opObjectId: "op-fr-2",
      customerName: "Vivek Kulkarni",
      destination: "Bali",
      milestone: "50% Token Advance (Razorpay)",
      amount: 48000,
      mode: "Razorpay Netbanking",
      transactionId: "pay_Q9mN8832TzXa41",
      submittedBy: "Sneha Kulkarni",
      submittedAt: minusDays(2),
      status: "pending_approval",
    },
  ];

  const gallery = [
    {
      _id: "gal-1",
      title: "Halong Bay Luxury Cruise",
      category: "Vietnam",
      imageUrl: destinations[0].heroImage,
      createdAt: minusDays(10),
    },
    {
      _id: "gal-2",
      title: "Ubud Rice Terraces & Private Villas",
      category: "Bali",
      imageUrl: destinations[1].heroImage,
      createdAt: minusDays(8),
    },
    {
      _id: "gal-3",
      title: "Dal Lake Shikara Sunset",
      category: "Kashmir",
      imageUrl: destinations[2].heroImage,
      createdAt: minusDays(4),
    },
  ];

  const users = [
    {
      _id: "usr-1",
      firstName: "Ananya",
      lastName: "Deshpande",
      email: "ananya.d@example.com",
      phone: "+91 98220 11882",
      role: "user",
      isActive: true,
      createdAt: minusDays(15),
    },
    {
      _id: "usr-2",
      firstName: "Vivek",
      lastName: "Kulkarni",
      email: "vivek.k@example.com",
      phone: "+91 98450 22991",
      role: "user",
      isActive: true,
      createdAt: minusDays(7),
    },
    {
      _id: "usr-3",
      firstName: "Siddharth",
      lastName: "Bhosale",
      email: "siddharth.b@example.com",
      phone: "+91 99210 77441",
      role: "user",
      isActive: true,
      createdAt: minusDays(3),
    },
  ];

  const activityLogs = [
    {
      _id: "actlog-1",
      action: "update_status",
      entity: "Enquiry",
      description: "Finalized FR-2026-0041 Vietnam 6N Booking for Ananya Deshpande",
      actor: { firstName: "Rohan", lastName: "Deshmukh", role: "admin" },
      createdAt: minusDays(5),
    },
    {
      _id: "actlog-2",
      action: "create",
      entity: "Enquiry",
      description: "New lead captured from Instagram Ad: Pooja Sawant (Vietnam)",
      actor: { firstName: "Sneha", lastName: "Kulkarni", role: "sales-manager" },
      createdAt: todayIso,
    },
  ];

  return {
    staff,
    destinations,
    packages,
    enquiries,
    bookings,
    operations,
    vendors,
    financeApprovals,
    gallery,
    users,
    activityLogs,
    targets: {},
  };
}

function loadDb(): MockDb {
  if (typeof window === "undefined") return createInitialMockDb();
  try {
    const raw = window.localStorage.getItem(MOCK_DB_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.enquiries && parsed?.operations && parsed?.bookings) {
        return parsed;
      }
    }
  } catch {}
  const init = createInitialMockDb();
  saveDb(init);
  return init;
}

function saveDb(db: MockDb) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(MOCK_DB_KEY, JSON.stringify(db));
  } catch {}
}

export function resetMockDb() {
  const fresh = createInitialMockDb();
  saveDb(fresh);
  return fresh;
}

function recomputeOperation(op: any) {
  const tCost = (op.transports || []).reduce((s: number, t: any) => s + (Number(t.vendorCost) || 0), 0);
  const aCost = (op.accommodations || []).reduce((s: number, a: any) => s + (Number(a.vendorCost) || 0), 0);
  const actCost = (op.activities || []).reduce((s: number, act: any) => s + (Number(act.vendorCost) || 0), 0);
  const visa = Number(op.visaCost) || 0;
  const ins = Number(op.insuranceCost) || 0;
  const misc = (op.miscCharges || []).reduce((s: number, m: any) => s + (Number(m.amount) || 0), 0);
  const totalVendorCost = tCost + aCost + actCost + visa + ins + misc;
  const paid = (op.customerPayments || []).reduce(
    (s: number, cp: any) => s + (cp.paymentStatus === "paid" ? Number(cp.paidAmount || cp.amount || 0) : 0),
    0
  );
  const selling = Number(op.effectiveSelling ?? op.sellingPrice ?? 0);
  const grossProfit = selling - totalVendorCost;
  const profitPercentage = selling > 0 ? Math.round((grossProfit / selling) * 100) : 0;
  return {
    ...op,
    totalVendorCost,
    totalReceived: paid,
    pendingPayment: Math.max(0, selling - paid),
    grossProfit,
    profitPercentage,
  };
}

export async function handleMockApiRequest(endpoint: string, options: RequestInit = {}): Promise<any> {
  const method = (options.method || "GET").toUpperCase();
  const [rawPath, rawQuery] = endpoint.split("?");
  const path = rawPath.replace(/\/+$/, "") || "/";
  const qs = new URLSearchParams(rawQuery || "");
  let body: any = {};
  if (typeof options.body === "string" && options.body.trim()) {
    try {
      body = JSON.parse(options.body);
    } catch {
      body = {};
    }
  }

  const db = loadDb();

  // ── 1. Dashboard Stats ──────────────────────────────────────────────────
  if (path === "/admin/stats" && method === "GET") {
    const totalRevenue = db.bookings.reduce((s, b) => s + (Number(b.totalAmount) || 0), 0);
    return {
      status: "success",
      data: {
        totalBookings: db.bookings.length,
        totalRevenue,
        totalUsers: db.users.length,
        totalPackages: db.packages.filter((p) => !p.isCustom).length,
        totalDestinations: db.destinations.length,
        pendingBookings: db.bookings.filter((b) => b.bookingStatus === "pending").length,
        pendingReviews: 0,
        newEnquiries: db.enquiries.filter((e) => e.status === "new").length,
      },
    };
  }

  // ── 2. Universal Search ─────────────────────────────────────────────────
  if (path === "/universal-search" && method === "GET") {
    const q = (qs.get("q") || "").trim().toLowerCase();
    const match = (s?: string) => (s || "").toLowerCase().includes(q);
    return {
      status: "success",
      data: {
        enquiries: db.enquiries.filter((e) => match(e.enquiryNumber) || match(e.fullName) || match(e.phone) || match(e.destination)).slice(0, 5),
        bookings: db.bookings.filter((b) => match(b.bookingId) || match(b.primaryTraveller?.firstName) || match(b.packageName)).slice(0, 5),
        operations: db.operations.filter((o) => match(o.operationId) || match(o.customer?.name) || match(o.destination)).slice(0, 5),
        packages: db.packages.filter((p) => match(p.name) || match(p.destination?.name)).slice(0, 5),
      },
    };
  }

  // ── 3. Enquiries & CRM ──────────────────────────────────────────────────
  if (path === "/enquiries/stats" && method === "GET") {
    const byStatus: Record<string, number> = {};
    db.enquiries.forEach((e) => {
      byStatus[e.status] = (byStatus[e.status] || 0) + 1;
    });
    const converted = db.enquiries.filter((e) => e.status === "converted");
    const totalVal = converted.reduce((s, e) => s + (Number(e.budget) || 0), 0);
    return {
      status: "success",
      data: {
        byStatus,
        conversionRate: db.enquiries.length > 0 ? Math.round((converted.length / db.enquiries.length) * 100) : 0,
        avgDaysToConvert: 3.2,
        totalConversionValue: totalVal,
        followUpsDueToday: db.enquiries.filter((e) => Boolean(e.followUpDate) && e.status !== "converted" && e.status !== "closed").length,
        total: db.enquiries.length,
      },
    };
  }

  if (path === "/enquiries/follow-ups/today" && method === "GET") {
    const items = db.enquiries.filter((e) => Boolean(e.followUpDate) && e.status !== "converted" && e.status !== "closed");
    return { status: "success", data: items, total: items.length, pages: 1 };
  }

  if (path === "/enquiries/pipeline/matrix" && method === "GET") {
    return { status: "success", data: db.enquiries };
  }

  if (path === "/enquiries" && method === "GET") {
    let items = [...db.enquiries];
    const search = (qs.get("search") || "").trim().toLowerCase();
    const statuses = (qs.get("status") || "").split(",").filter(Boolean);
    const assignedTo = qs.get("assignedTo");
    const channel = (qs.get("channel") || "").split(",").filter(Boolean);
    const dest = (qs.get("destination") || "").trim().toLowerCase();

    if (search) {
      items = items.filter((e) =>
        `${e.enquiryId} ${e.firstName} ${e.lastName} ${e.email} ${e.phone} ${e.destination} ${e.packageName}`.toLowerCase().includes(search)
      );
    }
    if (statuses.length > 0 && !statuses.includes("all")) {
      items = items.filter((e) => statuses.includes(e.status));
    }
    if (assignedTo === "unassigned") {
      items = items.filter((e) => !e.assignedTo);
    } else if (assignedTo && assignedTo !== "all") {
      items = items.filter((e) => e.assignedTo?._id === assignedTo);
    }
    if (channel.length > 0) {
      items = items.filter((e) => channel.includes(e.source) || channel.includes(e.channel));
    }
    if (dest) {
      items = items.filter((e) => (e.destination || "").toLowerCase().includes(dest));
    }

    return {
      status: "success",
      data: items,
      total: items.length,
      page: 1,
      pages: 1,
    };
  }

  if (path === "/enquiries/manual" && method === "POST") {
    const assignee = db.staff.find((s) => s._id === body.assignedTo) || null;
    const newEnq = {
      _id: `enq-fr-${Date.now()}`,
      type: "general",
      enquiryId: `ENQ-FR-00${106 + db.enquiries.length}`,
      firstName: body.firstName || (body.fullName ? String(body.fullName).split(" ")[0] : "New"),
      lastName: body.lastName || (body.fullName ? String(body.fullName).split(" ").slice(1).join(" ") : "Lead"),
      email: body.email || "guest@example.com",
      phone: body.phone || "+91 98000 00000",
      destination: body.destination || "Custom",
      packageName: body.packageName || body.destination || "Package Inquiry",
      linkedItineraries: [],
      travelDate: body.travelDate || plusDays(30),
      travellerCount: (Number(body.adultCount) || 2) + (Number(body.childCount) || 0),
      adultCount: Number(body.adultCount) || 2,
      childCount: Number(body.childCount) || 0,
      infantCount: Number(body.infantCount) || 0,
      budget: body.budget ? Number(body.budget) : undefined,
      source: body.source || body.channel || "whatsapp",
      channel: "Apex Holidays",
      status: assignee ? "assigned" : "new",
      priority: body.priority || "medium",
      assignedTo: assignee,
      message: body.message || "",
      notes: [],
      callLog: [],
      dnpCount: 0,
      tags: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    db.enquiries.unshift(newEnq);
    saveDb(db);
    return { status: "success", data: newEnq };
  }

  if (path === "/enquiries/bulk" && method === "POST") {
    const ids: string[] = body.ids || [];
    db.enquiries = db.enquiries.map((e) => {
      if (!ids.includes(e._id)) return e;
      if (body.action === "close") return { ...e, status: "closed", lostReason: body.payload?.lostReason || "other" };
      if (body.action === "reassign") {
        const assignee = db.staff.find((s) => s._id === body.payload?.assignedTo) || null;
        return { ...e, assignedTo: assignee, status: e.status === "new" && assignee ? "assigned" : e.status };
      }
      return e;
    });
    saveDb(db);
    return { status: "success" };
  }

  const enqCallMatch = path.match(/^\/enquiries\/([^/]+)\/call$/);
  if (enqCallMatch && method === "POST") {
    const eid = enqCallMatch[1];
    const enq = db.enquiries.find((e) => e._id === eid);
    if (enq) {
      const log = {
        _id: `cl-${Date.now()}`,
        outcome: body.outcome || "answered",
        duration: body.duration,
        notes: body.notes,
        by: { firstName: "Rohan", lastName: "Deshmukh" },
        attemptedAt: new Date().toISOString(),
      };
      enq.callLog = [...(enq.callLog || []), log];
      if (log.outcome === "dnp") enq.dnpCount = (enq.dnpCount || 0) + 1;
      enq.lastContactedAt = log.attemptedAt;
      if (body.status) enq.status = body.status;
      saveDb(db);
      return { status: "success", data: enq };
    }
  }

  const enqLinkMatch = path.match(/^\/enquiries\/([^/]+)\/send-booking-link$/);
  if (enqLinkMatch && method === "POST") {
    return { status: "success", message: "Partner booking link sent (Mock Preview)" };
  }

  const enqIdMatch = path.match(/^\/enquiries\/([^/]+)$/);
  if (enqIdMatch) {
    const eid = enqIdMatch[1];
    if (method === "GET") {
      const enq = db.enquiries.find((e) => e._id === eid);
      return { status: "success", data: enq || db.enquiries[0] };
    }
    if (method === "PUT") {
      const enq = db.enquiries.find((e) => e._id === eid);
      if (enq) {
        if (body.note) {
          enq.notes = [{ _id: `n-${Date.now()}`, text: body.note, by: { firstName: "Rohan", lastName: "Deshmukh" }, date: new Date().toISOString() }, ...(enq.notes || [])];
        }
        if ("assignedTo" in body) {
          enq.assignedTo = body.assignedTo ? db.staff.find((s) => s._id === body.assignedTo) || null : null;
        }
        Object.keys(body).forEach((k) => {
          if (k !== "note" && k !== "assignedTo") enq[k] = body[k];
        });
        saveDb(db);
      }
      return { status: "success", data: enq };
    }
    if (method === "DELETE") {
      db.enquiries = db.enquiries.filter((e) => e._id !== eid);
      saveDb(db);
      return { status: "success" };
    }
  }

  // ── 4. Bookings ─────────────────────────────────────────────────────────
  if (path === "/bookings/all" && method === "GET") {
    let items = [...db.bookings];
    const search = (qs.get("search") || "").trim().toLowerCase();
    const st = qs.get("bookingStatus");
    if (search) {
      items = items.filter((b) =>
        `${b.bookingId} ${b.primaryTraveller?.firstName} ${b.primaryTraveller?.lastName} ${b.packageName}`.toLowerCase().includes(search)
      );
    }
    if (st && st !== "all") items = items.filter((b) => b.bookingStatus === st);
    return { status: "success", data: items, total: items.length, pages: 1 };
  }

  if (path === "/bookings/manual" && method === "POST") {
    const pkg = db.packages.find((p) => p._id === body.packageId) || db.packages[0];
    const amt = Number(body.totalAmount) || pkg?.price || 50000;
    const newB = {
      _id: `bk-fr-${Date.now()}`,
      bookingId: `FR-2026-00${44 + db.bookings.length}`,
      brand: "apex",
      user: { firstName: body.firstName || "Guest", lastName: body.lastName || "", email: body.email || "", phone: body.phone || "" },
      primaryTraveller: { firstName: body.firstName || "Guest", lastName: body.lastName || "", email: body.email || "", phone: body.phone || "" },
      travellers: { adults: Number(body.adults) || 2, children: Number(body.children) || 0, infants: 0 },
      travellersDetails: [],
      package: pkg,
      destination: pkg?.destination,
      packageName: pkg?.name || "Custom Package",
      travelDate: body.travelDate || plusDays(20),
      returnDate: body.returnDate || plusDays(25),
      pax: (Number(body.adults) || 2) + (Number(body.children) || 0),
      totalAmount: amt,
      paidAmount: 0,
      bookingStatus: "pending",
      paymentStatus: "pending",
      paymentFinanceStatus: "none",
      createdAt: new Date().toISOString(),
    };
    db.bookings.unshift(newB);
    saveDb(db);
    return { status: "success", data: newB };
  }

  const bookingSubMatch = path.match(/^\/bookings\/([^/]+)(?:\/(status|dates|primary-traveller|passengers|hotel-options))?$/);
  if (bookingSubMatch) {
    const bid = bookingSubMatch[1];
    const sub = bookingSubMatch[2];
    const b = db.bookings.find((x) => x._id === bid);
    if (method === "GET" && !sub) {
      return { status: "success", data: b || db.bookings[0] };
    }
    if (b && method === "PUT") {
      if (sub === "status") {
        if (body.bookingStatus) b.bookingStatus = body.bookingStatus;
        if (body.paymentStatus) b.paymentStatus = body.paymentStatus;
      } else if (sub === "dates") {
        b.travelDate = body.travelDate;
        b.returnDate = body.returnDate;
      } else if (sub === "primary-traveller") {
        b.primaryTraveller = { ...b.primaryTraveller, ...body };
      } else if (sub === "passengers") {
        b.travellersDetails = body.travellersDetails || b.travellersDetails;
      } else if (sub === "hotel-options") {
        b.selectedHotelOptions = body.selectedHotelOptions;
      }
      saveDb(db);
      return { status: "success", data: b };
    }
  }

  if (path === "/payments/create-link" && method === "POST") {
    return {
      status: "success",
      data: { short_url: `https://rzp.io/l/letslive-franchise-${Date.now()}` },
    };
  }

  // ── 5. Operations, Vendors & Finance ────────────────────────────────────
  if (path === "/operations/finance/overview" && method === "GET") {
    const recomputed = db.operations.map(recomputeOperation);
    const vendorPayables = recomputed.reduce((s, o) => s + o.totalVendorCost, 0);
    const vendorPaid = recomputed.reduce(
      (s, o) =>
        s +
        (o.transports || []).reduce((a: number, x: any) => a + (Number(x.paidAmount) || 0), 0) +
        (o.accommodations || []).reduce((a: number, x: any) => a + (Number(x.paidAmount) || 0), 0) +
        (o.activities || []).reduce((a: number, x: any) => a + (Number(x.paidAmount) || 0), 0),
      0
    );
    const customerReceivables = recomputed.reduce((s, o) => s + o.effectiveSelling, 0);
    const customerReceived = recomputed.reduce((s, o) => s + o.totalReceived, 0);
    return {
      status: "success",
      data: {
        vendorPayables,
        vendorPaid,
        vendorPending: Math.max(0, vendorPayables - vendorPaid),
        customerReceivables,
        customerReceived,
        customerPending: Math.max(0, customerReceivables - customerReceived),
        netPosition: customerReceived - vendorPaid,
        urgentPaymentsCount: 1,
      },
    };
  }

  if (path === "/operations/finance/urgent" && method === "GET") {
    return {
      status: "success",
      data: [
        {
          _id: "urg-1",
          vendor: "Bali Horizon Holidays",
          serviceType: "hotel",
          amount: 54000,
          paidAmount: 25000,
          dueDate: plusDays(3),
          status: "partial",
          operation: { operationId: "OP-FR-102", customer: { name: "Vivek Kulkarni" }, destination: "Bali" },
        },
      ],
    };
  }

  if (path === "/operations/salesperson/stats" && method === "GET") {
    const byRep = db.staff
      .filter((s) => s.department !== "ops")
      .map((s) => {
        const ops = db.operations.filter((o) => o.salesperson?._id === s._id);
        return {
          _id: s._id,
          name: `${s.firstName} ${s.lastName}`,
          bookingsCount: ops.length,
          totalSelling: ops.reduce((a, o) => a + (o.sellingPrice || 0), 0),
          totalProfit: ops.reduce((a, o) => a + (o.grossProfit || 0), 0),
        };
      });
    return { status: "success", data: byRep };
  }

  if (path === "/operations" && method === "GET") {
    let ops = db.operations.map(recomputeOperation);
    const st = qs.get("status");
    const pending = qs.get("hasPendingPayment");
    if (st && st !== "all") ops = ops.filter((o) => o.status === st);
    if (pending === "true") ops = ops.filter((o) => o.pendingPayment > 0);
    return {
      status: "success",
      data: ops,
      total: ops.length,
      pages: 1,
      alertCounts: { next2Days: 0, next7Days: 1, next15Days: 2, next30Days: 2, allUpcoming: 2 },
    };
  }

  const opItemMatch = path.match(/^\/operations\/([^/]+)\/(transports|accommodations|activities|customer-payments)(?:\/([^/]+))?$/);
  if (opItemMatch) {
    const [, oid, section, itemId] = opItemMatch;
    const key = section === "customer-payments" ? "customerPayments" : section;
    const op = db.operations.find((o) => o._id === oid);
    if (op) {
      if (method === "POST") {
        const created = { _id: `${key}-${Date.now()}`, ...body };
        op[key] = [...(op[key] || []), created];
        saveDb(db);
        return { status: "success", data: created };
      }
      if (method === "PUT" && itemId) {
        op[key] = (op[key] || []).map((item: any) => (item._id === itemId ? { ...item, ...body } : item));
        saveDb(db);
        const updated = op[key].find((x: any) => x._id === itemId);
        return { status: "success", data: updated };
      }
      if (method === "DELETE" && itemId) {
        op[key] = (op[key] || []).filter((item: any) => item._id !== itemId);
        saveDb(db);
        return { status: "success" };
      }
    }
  }

  const opSubAction = path.match(/^\/operations\/([^/]+)\/(recalculate|dates|customer-payments\/allot|customer-payments\/split|passengers)$/);
  if (opSubAction) {
    const [, oid, action] = opSubAction;
    const idx = db.operations.findIndex((o) => o._id === oid);
    if (idx >= 0) {
      const op = db.operations[idx];
      if (action === "dates") {
        op.travelDates = { start: body.start || op.travelDates.start, end: body.end || op.travelDates.end };
      }
      db.operations[idx] = recomputeOperation(op);
      saveDb(db);
      return { status: "success", data: db.operations[idx] };
    }
  }

  const opIdMatch = path.match(/^\/operations\/([^/]+)$/);
  if (opIdMatch) {
    const oid = opIdMatch[1];
    const idx = db.operations.findIndex((o) => o._id === oid);
    if (method === "GET") {
      const op = recomputeOperation(db.operations[idx >= 0 ? idx : 0]);
      return { status: "success", data: op };
    }
    if (method === "PUT" && idx >= 0) {
      const op = db.operations[idx];
      if ("assignedTo" in body) op.assignedTo = body.assignedTo ? db.staff.find((s) => s._id === body.assignedTo) || null : null;
      if ("salesperson" in body) op.salesperson = body.salesperson ? db.staff.find((s) => s._id === body.salesperson) || null : null;
      Object.keys(body).forEach((k) => {
        if (k !== "assignedTo" && k !== "salesperson") op[k] = body[k];
      });
      db.operations[idx] = recomputeOperation(op);
      saveDb(db);
      return { status: "success", data: db.operations[idx] };
    }
    if (method === "DELETE" && idx >= 0) {
      db.operations.splice(idx, 1);
      saveDb(db);
      return { status: "success" };
    }
  }

  // ── 6. Finance Approvals & Vendors ──────────────────────────────────────
  if (path === "/finance/approvals" && method === "GET") {
    return { status: "success", data: db.financeApprovals };
  }

  const finAppMatch = path.match(/^\/finance\/approvals\/([^/]+)\/([^/]+)$/);
  if (finAppMatch && method === "POST") {
    const targetId = finAppMatch[2];
    db.financeApprovals = db.financeApprovals.filter((f) => f._id !== targetId);
    db.operations.forEach((op) => {
      (op.customerPayments || []).forEach((cp: any) => {
        if (cp._id === targetId) cp.paymentFinanceStatus = body.action === "approve" ? "approved" : "rejected";
      });
    });
    saveDb(db);
    return { status: "success" };
  }

  if (path === "/vendors") {
    if (method === "GET") return { status: "success", data: db.vendors };
    if (method === "POST") {
      const v = { _id: `vnd-${Date.now()}`, ...body };
      db.vendors.unshift(v);
      saveDb(db);
      return { status: "success", data: v };
    }
  }

  const vendorMatch = path.match(/^\/vendors\/([^/]+)(\/assignments)?$/);
  if (vendorMatch) {
    const vid = vendorMatch[1];
    if (vendorMatch[2] === "/assignments") {
      const v = db.vendors.find((x) => x._id === vid);
      return { status: "success", data: { vendor: v, assignments: [] } };
    }
    if (method === "PUT") {
      db.vendors = db.vendors.map((v) => (v._id === vid ? { ...v, ...body } : v));
      saveDb(db);
      return { status: "success", data: db.vendors.find((v) => v._id === vid) };
    }
    if (method === "DELETE") {
      db.vendors = db.vendors.filter((v) => v._id !== vid);
      saveDb(db);
      return { status: "success" };
    }
  }

  // ── 7. Packages, Itineraries, Destinations, Gallery, Templates ──────────
  if (path === "/destinations" && method === "GET") {
    return { status: "success", data: db.destinations, total: db.destinations.length, pages: 1 };
  }

  if (path === "/packages/custom" && method === "GET") {
    const customs = db.packages.filter((p) => p.isCustom);
    return { status: "success", data: customs, total: customs.length };
  }

  if (path === "/packages") {
    if (method === "GET") {
      let pkgs = db.packages.filter((p) => !p.isCustom || qs.get("includeCustom") === "true");
      const search = (qs.get("search") || "").trim().toLowerCase();
      if (search) pkgs = pkgs.filter((p) => `${p.name} ${p.destination?.name}`.toLowerCase().includes(search));
      return { status: "success", data: pkgs, total: pkgs.length, pages: 1 };
    }
    if (method === "POST") {
      const created = { _id: `pkg-fr-${Date.now()}`, slug: `pkg-${Date.now()}`, approvalStatus: "approved", ...body };
      db.packages.unshift(created);
      saveDb(db);
      return { status: "success", data: created };
    }
  }

  const pkgDupMatch = path.match(/^\/packages\/([^/]+)\/duplicate$/);
  if (pkgDupMatch && method === "POST") {
    const orig = db.packages.find((p) => p._id === pkgDupMatch[1]) || db.packages[0];
    const copy = {
      ...orig,
      _id: `itin-fr-${Date.now()}`,
      name: body.name || `${orig.name} (Copy)`,
      slug: `copy-${Date.now()}`,
      isCustom: body.isCustom ?? orig.isCustom,
    };
    db.packages.unshift(copy);
    saveDb(db);
    return { status: "success", data: copy };
  }

  const pkgIdMatch = path.match(/^\/packages\/([^/]+)$/);
  if (pkgIdMatch) {
    const pid = pkgIdMatch[1];
    if (method === "GET") {
      const found = db.packages.find((p) => p._id === pid || p.slug === pid) || db.packages[0];
      return { status: "success", data: found };
    }
    if (method === "PUT") {
      db.packages = db.packages.map((p) => (p._id === pid ? { ...p, ...body } : p));
      saveDb(db);
      return { status: "success", data: db.packages.find((p) => p._id === pid) };
    }
    if (method === "DELETE") {
      db.packages = db.packages.filter((p) => p._id !== pid);
      saveDb(db);
      return { status: "success" };
    }
  }

  if (path === "/gallery") {
    if (method === "GET") return { status: "success", data: db.gallery };
    if (method === "POST") {
      const img = { _id: `gal-${Date.now()}`, createdAt: new Date().toISOString(), ...body };
      db.gallery.unshift(img);
      saveDb(db);
      return { status: "success", data: img };
    }
  }

  if (path === "/upload" && method === "POST") {
    return { status: "success", data: { url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80" } };
  }

  if (path.startsWith("/day-templates") || path.startsWith("/templates")) {
    return { status: "success", data: [] };
  }

  // ── 8. Users, Staff, Targets & Activity ─────────────────────────────────
  if (path === "/users/staff" && method === "GET") {
    const dept = qs.get("department");
    const filtered = dept ? db.staff.filter((s) => s.department === dept || s.department === "both") : db.staff;
    return { status: "success", data: filtered };
  }

  if (path === "/users/search" && method === "GET") {
    const em = (qs.get("email") || "").toLowerCase();
    const u = db.users.find((x) => x.email.toLowerCase() === em) || null;
    return { status: "success", data: u };
  }

  if (path === "/users" && method === "GET") {
    return { status: "success", data: db.users, total: db.users.length, pages: 1 };
  }

  const perfMatch = path.match(/^\/users\/([^/]+)\/performance$/);
  if (perfMatch && method === "GET") {
    const sid = perfMatch[1] === "me" ? db.staff[0]._id : perfMatch[1];
    const member = db.staff.find((s) => s._id === sid) || db.staff[0];
    return {
      status: "success",
      data: {
        user: member,
        period: qs.get("period") || "monthly",
        year: Number(qs.get("year")) || 2026,
        month: Number(qs.get("month")) || 12,
        inquiriesManaged: db.enquiries.filter((e) => e.assignedTo?._id === member._id).length + 4,
        conversions: 2,
        clientsHandled: 6,
        revenueGenerated: 209000,
        profitGenerated: 43500,
        grossProfit: 43500,
        netProfit: 38000,
        incentivesEarned: 2500,
        pendingIncentives: 1500,
        totalReviewsEntered: 0,
        reviewsByPackage: [],
        target: db.targets[member._id] || {
          exists: true,
          id: `tgt-${member._id}`,
          periodType: "monthly",
          year: 2026,
          month: 12,
          salesTarget: 5,
          salesAchieved: 2,
          isSalesAchieved: false,
          salesProgressPercent: 40,
          revenueTarget: 350000,
          revenueAchieved: 209000,
          isRevenueAchieved: false,
          revenueProgressPercent: 60,
          reviewTarget: 0,
          reviewAchieved: 0,
          isReviewAchieved: null,
          reviewProgressPercent: 0,
          overallStatus: "in-progress",
        },
        recentActivity: db.activityLogs,
      },
    };
  }

  if (path === "/targets" && method === "POST") {
    const sid = body.userId || db.staff[0]._id;
    db.targets[sid] = {
      exists: true,
      id: `tgt-${sid}`,
      periodType: body.periodType || "monthly",
      year: body.year || 2026,
      month: body.month || 12,
      salesTarget: Number(body.salesTarget) || 5,
      salesAchieved: 2,
      isSalesAchieved: false,
      salesProgressPercent: 40,
      revenueTarget: Number(body.revenueTarget) || 350000,
      revenueAchieved: 209000,
      isRevenueAchieved: false,
      revenueProgressPercent: 60,
      reviewTarget: 0,
      reviewAchieved: 0,
      isReviewAchieved: null,
      reviewProgressPercent: 0,
      overallStatus: "in-progress",
    };
    saveDb(db);
    return { status: "success", data: db.targets[sid] };
  }

  if (path === "/admin/staff") {
    if (method === "GET") return { status: "success", data: db.staff };
    if (method === "POST") {
      const created: MockStaff = {
        _id: `st-fr-${Date.now()}`,
        firstName: body.firstName || "New",
        lastName: body.lastName || "Staff",
        email: body.email || "staff@partner.letslivetours.com",
        role: body.role || "sales-staff",
        department: body.department || "sales",
        activeLeadsCount: 0,
        isActive: true,
        createdAt: new Date().toISOString(),
      };
      if (created.role === "user") {
        db.users.unshift(created);
      } else {
        db.staff.unshift(created);
      }
      saveDb(db);
      return { status: "success", data: created };
    }
  }

  const staffIdMatch = path.match(/^\/admin\/staff\/([^/]+)$/);
  if (staffIdMatch) {
    const sid = staffIdMatch[1];
    if (method === "PUT") {
      db.staff = db.staff.map((s) => (s._id === sid ? { ...s, ...body } : s));
      saveDb(db);
      return { status: "success", data: db.staff.find((s) => s._id === sid) };
    }
    if (method === "DELETE") {
      db.staff = db.staff.filter((s) => s._id !== sid);
      saveDb(db);
      return { status: "success" };
    }
  }

  if (path.startsWith("/admin/activity") && method === "GET") {
    return { status: "success", data: db.activityLogs, total: db.activityLogs.length, pages: 1 };
  }

  // Fallback for any other endpoint — safe empty success so no UI screen crashes
  return { status: "success", data: [] };
}
