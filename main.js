// =============================================
// KACHRA SETH — BETUL DISTRICT, MADHYA PRADESH
// =============================================

const BETUL_DATA = {
  district: "Betul",
  state: "Madhya Pradesh",
  helpline: "1800-KACHRA",
  email: "help@kachraseth.in",

  tehsils: [
    {
      name: "Betul (Shahar)",
      pin: "460001",
      areas: [
        "Betul Bazar","Civil Lines","Moti Ward","Parik Compound",
        "Gandhi Chowk","Railway Station Area","Bus Stand Area",
        "Subhash Ward","Nehru Ward","Azad Ward","Ambedkar Nagar",
        "Indira Colony","Shastri Nagar","Vikas Nagar","Housing Board Colony",
        "Nishant Colony","New Bus Stand","Old Bus Stand","Kachehri Road",
        "Collectorate Area","Medical College Road","ITI Colony","Sanjay Nagar",
        "Adarsh Colony","Patel Colony","Jawahar Colony","Old Betul"
      ]
    },
    {
      name: "Multai",
      pin: "460661",
      areas: [
        "Multai Bazar","Tapti Nagar","Station Road Multai",
        "Gandhi Ward Multai","Nehru Colony Multai","Ram Nagar Multai",
        "Shiv Nagar Multai","Near Tapti Udgam","Multai Chowk","New Colony Multai"
      ]
    },
    {
      name: "Amla",
      pin: "460553",
      areas: [
        "Amla Bazar","Amla Station","Ward 1 Amla","Ward 2 Amla",
        "Railway Colony Amla","New Colony Amla","Old Amla","Main Market Amla"
      ]
    },
    {
      name: "Athner",
      pin: "460110",
      areas: [
        "Athner Bazar","Athner Station","Main Road Athner",
        "Colony Athner","Gram Panchayat Area Athner","Chowk Athner"
      ]
    },
    {
      name: "Bhensdehi (Bhainsdehi)",
      pin: "460220",
      areas: [
        "Bhensdehi Bazar","Station Area Bhensdehi",
        "Ward 1 Bhensdehi","Ward 2 Bhensdehi","Near Tehsil Office Bhensdehi","Main Chowk Bhensdehi"
      ]
    },
    {
      name: "Ghoradongri",
      pin: "460443",
      areas: [
        "Ghoradongri Bazar","Main Chowk Ghoradongri",
        "Near Forest Area","Station Road Ghoradongri","Colony Area Ghoradongri"
      ]
    },
    {
      name: "Chicholi",
      pin: "460330",
      areas: [
        "Chicholi Bazar","Main Road Chicholi","Ward 1 Chicholi","Ward 2 Chicholi","Near Tehsil Chicholi"
      ]
    },
    {
      name: "Prabhat Pattan",
      pin: "460665",
      areas: [
        "Prabhat Pattan Bazar","Main Road Prabhat Pattan","Colony Area Prabhat Pattan"
      ]
    },
    {
      name: "Shahpur",
      pin: "460449",
      areas: [
        "Shahpur Bazar","Main Chowk Shahpur","Colony Area Shahpur","Near Shahpur Station"
      ]
    }
  ],

  rates: [
    {name:"Raddi / Akhbaar",icon:"📰",cat:"paper",rate:11,unit:"kg",trend:"stable",min:"5kg"},
    {name:"Kaagaz / Copy",icon:"📚",cat:"paper",rate:13,unit:"kg",trend:"stable",min:"3kg"},
    {name:"Cardboard / Dabba",icon:"📦",cat:"paper",rate:9,unit:"kg",trend:"stable",min:"5kg"},
    {name:"Loha / Iron",icon:"🔩",cat:"metal",rate:26,unit:"kg",trend:"up",min:"10kg"},
    {name:"Steel / Estaeel",icon:"⚙️",cat:"metal",rate:30,unit:"kg",trend:"stable",min:"5kg"},
    {name:"Taamba / Copper",icon:"🟡",cat:"metal",rate:470,unit:"kg",trend:"up",min:"500g"},
    {name:"Peetal / Brass",icon:"🟤",cat:"metal",rate:310,unit:"kg",trend:"stable",min:"500g"},
    {name:"Aluminum",icon:"🥈",cat:"metal",rate:38,unit:"kg",trend:"down",min:"2kg"},
    {name:"Zinc / Jast",icon:"⚫",cat:"metal",rate:85,unit:"kg",trend:"stable",min:"2kg"},
    {name:"Plastic (Mixed)",icon:"🍶",cat:"plastic",rate:7,unit:"kg",trend:"stable",min:"10kg"},
    {name:"Hard Plastic",icon:"🧴",cat:"plastic",rate:10,unit:"kg",trend:"up",min:"5kg"},
    {name:"PET Bottle",icon:"🧊",cat:"plastic",rate:14,unit:"kg",trend:"stable",min:"5kg"},
    {name:"TV / Monitor (Old)",icon:"📺",cat:"electronic",rate:350,unit:"pc",trend:"stable",min:"1pc"},
    {name:"Mobile / Laptop",icon:"📱",cat:"electronic",rate:75,unit:"kg",trend:"up",min:"1pc"},
    {name:"Bijli Wire / Cable",icon:"🔌",cat:"electronic",rate:32,unit:"kg",trend:"stable",min:"2kg"},
    {name:"AC / Fridge / Cooler",icon:"❄️",cat:"electronic",rate:800,unit:"pc",trend:"up",min:"1pc"},
    {name:"Washing Machine",icon:"🔧",cat:"electronic",rate:500,unit:"pc",trend:"stable",min:"1pc"},
    {name:"Kaanch / Glass",icon:"🪟",cat:"other",rate:4,unit:"kg",trend:"stable",min:"10kg"},
    {name:"Rubber / Tyre",icon:"⚫",cat:"other",rate:16,unit:"kg",trend:"stable",min:"5kg"},
    {name:"Kapda / Purane Kapde",icon:"👕",cat:"other",rate:5,unit:"kg",trend:"down",min:"10kg"},
  ],

  kabadiwalas: [
    {id:"KB001",name:"Rafiq Bhai",area:"Betul Bazar / Civil Lines",rating:4.9,pickups:342,vehicle:"Tempo"},
    {id:"KB002",name:"Suresh Kabadiwala",area:"Moti Ward / Gandhi Chowk",rating:4.8,pickups:287,vehicle:"E-Rickshaw"},
    {id:"KB003",name:"Imran Kabadi",area:"Railway Area / Bus Stand",rating:4.7,pickups:195,vehicle:"Cycle + Thela"},
    {id:"KB004",name:"Ramu Kachrewala",area:"Colony Area / ITI Road",rating:4.9,pickups:412,vehicle:"Tempo"},
    {id:"KB005",name:"Aslam Bhai",area:"Multai",rating:4.8,pickups:156,vehicle:"E-Rickshaw"},
    {id:"KB006",name:"Golu Kabadi",area:"Amla",rating:4.6,pickups:98,vehicle:"Cycle"},
    {id:"KB007",name:"Shyam Kachriwala",area:"Athner / Bhensdehi",rating:4.7,pickups:134,vehicle:"Tempo"},
  ]
};

const BETUL_TEHSILS = BETUL_DATA.tehsils.map(t => t.name);

function getAreasByTehsil(tehsilName) {
  const t = BETUL_DATA.tehsils.find(t => t.name === tehsilName);
  return t ? t.areas : [];
}
function getPinByTehsil(tehsilName) {
  const t = BETUL_DATA.tehsils.find(t => t.name === tehsilName);
  return t ? t.pin : "";
}

// =============================================
// SHARED UI FUNCTIONS
// =============================================

function toggleMenu() {
  const m = document.getElementById('mobileMenu');
  if (m) m.classList.toggle('open');
}
function toggleChip(el) { el.classList.toggle('active'); }
function submitBooking() {
  alert('Booking ho gayi! 🎉\nBooking ID: KS' + Math.floor(Math.random() * 100000) + '\nAapke mobile pe SMS aayega.');
}

window.addEventListener('scroll', function () {
  const nav = document.getElementById('navbar');
  if (nav) nav.style.boxShadow = window.scrollY > 10
    ? '0 4px 20px rgba(26,122,74,0.15)'
    : '0 2px 12px rgba(26,122,74,0.1)';
});

function populateTehsilDropdown(selectId, onChange) {
  const sel = document.getElementById(selectId);
  if (!sel) return;
  sel.innerHTML = '<option value="">Tehsil / Area Choose Karo</option>';
  BETUL_TEHSILS.forEach(t => {
    const opt = document.createElement('option');
    opt.value = t;
    opt.textContent = t + ' — PIN ' + getPinByTehsil(t);
    sel.appendChild(opt);
  });
  if (onChange) sel.addEventListener('change', onChange);
}

function populateAreaDropdown(selectId, tehsilName) {
  const sel = document.getElementById(selectId);
  if (!sel) return;
  const areas = getAreasByTehsil(tehsilName);
  sel.innerHTML = '<option value="">Colony / Mohalla Choose Karo</option>';
  areas.forEach(a => {
    const opt = document.createElement('option');
    opt.value = a; opt.textContent = a;
    sel.appendChild(opt);
  });
}

// =============================================
// RAZORPAY PAYMENT INTEGRATION
// =============================================
// NOTE: Apna Razorpay Key ID neeche daalein
// Step 1: razorpay.com pe free account banao
// Step 2: Dashboard > API Keys se Key ID copy karo
// Step 3: "YOUR_RAZORPAY_KEY_ID" ki jagah apna key daalein

function openRazorpayPayment(amount, bookingId, customerName, customerMobile) {
  var options = {
    key: "YOUR_RAZORPAY_KEY_ID", // <-- Yahan apna key daalein
    amount: amount * 100, // Razorpay mein paise paisa (paise) mein hote hain
    currency: "INR",
    name: "Kachra Seth",
    description: "Scrap Pickup - Betul District",
    image: "", // Apna logo URL daalein
    order_id: bookingId,
    handler: function(response) {
      alert("✅ Payment Successful!\nPayment ID: " + response.razorpay_payment_id);
      window.location.href = "dashboard.html";
    },
    prefill: {
      name: customerName || "Customer",
      contact: customerMobile || ""
    },
    notes: {
      booking_id: bookingId,
      district: "Betul, MP"
    },
    theme: {
      color: "#1a5fa8"
    },
    modal: {
      ondismiss: function() {
        console.log("Payment cancelled");
      }
    }
  };

  var rzp = new Razorpay(options);
  rzp.on('payment.failed', function(response) {
    alert("❌ Payment failed: " + response.error.description);
  });
  rzp.open();
}

// UPI Direct Payment (free - no charges)
function openUPIPayment(amount, bookingId) {
  var upiId = "kachraseth@paytm"; // <-- Apna UPI ID daalein
  var upiUrl = "upi://pay?pa=" + upiId +
    "&pn=Kachra Seth" +
    "&am=" + amount +
    "&cu=INR" +
    "&tn=Booking " + bookingId;
  window.location.href = upiUrl;
}
