import type { SiloPageContent } from "./types"

/**
 * SILO 6 · head-term page — /movers-abu-dhabi
 *
 * Owns `movers abu dhabi` (6,600/mo, KD 36), `packers and movers abu dhabi`
 * (2,900, KD 30), moving company abu dhabi, movers in abu dhabi. Top-level URL
 * on purpose, silo 6 for linking: up to /moving-storage-abu-dhabi, sideways to
 * five silo-6 siblings. See silo5-head.ts for the sister page.
 *
 * SCOPE HONESTY (silo6.ts header): Abu Dhabi is a COLLECTION service. There is no
 * Abu Dhabi warehouse; goods are stored at our warehouse in Dubai, and we
 * DO move homes within Abu Dhabi (owner confirmed 2026-12-22). The 2026-11 brief
 * this was written from said otherwise in three places ("across Khalifa City, from
 * the island to Yas", "store your belongings in Abu Dhabi", a 16-district list);
 * all three are worded to match what is published instead.
 *
 * ALSO ABSENT (R24/R25/R26, no-public-pricing 2026-09-17): the AED price table
 * (all cells [CONFIRM]) and "fixed price after survey" (unconfirmed). The brief's
 * link to /movers-dubai is replaced by the /moving-storage-dubai hub, because a
 * silo-6 body may not link to a silo-5 child (rule 3).
 */
export const SILO6_HEAD_PAGES: SiloPageContent[] = [
  {
    silo: "s6",
    path: "/movers-abu-dhabi",
    crumb: "Movers in Abu Dhabi",
    navLabel: "Packers and movers in Abu Dhabi",
    navBlurb: "Packing, collection, transport and storage from one team.",
    title: "Movers in Abu Dhabi – Packers, Movers & Storage | SafeStorage",
    description:
      "Packers and movers in Abu Dhabi for homes, villas and offices. Packing, transport, assembly and storage handled by one team. Free quote.",
    keywords:
      "movers abu dhabi, movers in abu dhabi, packers and movers abu dhabi, moving company abu dhabi, abu dhabi movers, movers and packers abu dhabi",
    ogTitle: "Packers and Movers in Abu Dhabi",
    h1: "Packers and Movers in Abu Dhabi – Home, Villa and Office Moves",
    introH2: "One team from packing to storage",
    hero: [
      "Whether you're leaving Abu Dhabi for Dubai or another emirate, or your new place isn't ready yet, SafeStorage handles the full job: packing, dismantling, transport, reassembly and storage. One team, one quote and one point of contact from start to finish. It is the Abu Dhabi side of our [movers and packers in Abu Dhabi](/moving-storage-abu-dhabi) service.",
      "Worth saying first: Abu Dhabi is a collection service for us. We collect and pack at your address, and anything that needs holding is stored at our warehouse in Dubai.",
    ],
    sections: [
      {
        kind: "checklist",
        h2: "What every Abu Dhabi move includes",
        items: [
          "Free survey (in person or video) and a written quote.",
          "Packing materials supplied: cartons, bubble wrap, wardrobe boxes and mattress covers.",
          "Dismantling and reassembly of beds, wardrobes, dining sets and TV units.",
          "Covered trucks and a trained crew with a team lead on site.",
          "Unpacking and placement in the new home.",
          "Optional storage for items you're not taking yet.",
        ],
      },
      {
        kind: "table",
        h2: "Moving services in Abu Dhabi",
        columns: ["Service", "Best for"],
        rows: [
          [
            "[Apartment and house moves](/moving-storage-abu-dhabi/house-movers)",
            "Towers on Al Reem Island, Al Raha and Al Khalidiyah, with service-lift bookings",
          ],
          [
            "[Villa moves](/moving-storage-abu-dhabi/villa-movers)",
            "Khalifa City, Al Shamkha, Yas and Saadiyat: garages, gardens and gate access",
          ],
          [
            "[Office moves](/moving-storage-abu-dhabi/office-movers)",
            "Workstations, IT and archives, after hours or at weekends",
          ],
          [
            "[Furniture-only moves](/moving-storage-abu-dhabi/furniture-movers)",
            "A few large items or appliances",
          ],
          [
            "Abu Dhabi to Dubai",
            "Same-day moves between the two emirates. See [moving and storage in Dubai](/moving-storage-dubai).",
          ],
          ["Moving + storage", "Lease gaps, renovation, travel or relocation"],
        ],
      },
      {
        kind: "prose",
        h2: "Villa and office moves in Abu Dhabi",
        paras: [
          "A villa move is rarely just the rooms. Garages, store rooms, garden furniture and outdoor equipment often take as long as the inside of the house, and larger villas in Khalifa City or Al Shamkha are best surveyed before anyone gives a figure. We list what is going, what is being stored and what you are leaving behind, so the truck and crew match the job. Gate passes and community move permits are worth applying for early. The detail is on our page for [villa moves in Abu Dhabi](/moving-storage-abu-dhabi/villa-movers).",
          "Office moves work differently, because the business has to keep running. Tell us your working hours, the building's rules for the service lift and loading bay, and which equipment needs to be running first. We pack desks, files and IT by department and label each crate, so it can be set up in order at the other end. Moves can be planned after hours or at the weekend. Archive boxes you do not need straight away can go into storage in the same visit. See [office moves in Abu Dhabi](/moving-storage-abu-dhabi/office-movers) for what to prepare.",
        ],
      },
      {
        kind: "prose",
        h2: "Moving from Abu Dhabi to Dubai, or from Dubai to Abu Dhabi",
        paras: [
          "A move between the two cities is planned as one job: packing at the old address, the drive, and unpacking at the new one. Apartment moves are usually completed the same day. Larger homes depend on the volume and on the lift and parking slots at both ends, so give us both addresses when you ask for a quote.",
          "Check two sets of building rules, not one. Many towers need a move-out permit where you are leaving and a move-in permit where you are arriving, each with its own booking window. If the two dates do not line up, we hold your things in our Dubai warehouse and deliver when the new home is ready, so you are not paying for a second truck to move them into a temporary flat. The same applies in the other direction for a move from Dubai to Abu Dhabi. Our [moving and storage service in Dubai](/moving-storage-dubai) covers the Dubai end.",
        ],
      },
      {
        kind: "prose",
        h2: "Adding storage to your move",
        paras: [
          "Storage is an add-on to the move, not a second booking. We are a collection service in Abu Dhabi: the goods you want held are wrapped at your address, listed on an inventory and taken to our warehouse in DIP-1, Dubai. It is billed monthly on the space your items use, with no minimum term.",
          "It suits a gap between leases, a renovation, a posting abroad, or furniture that will not fit the new home. You can store part of the load and have the rest delivered to your new address, and ask for items back when you need them. Before the move, tell us which pieces are going into storage so they are packed and labelled separately. Sizes and how retrieval works are on our page for [self storage in Abu Dhabi](/self-storage-abu-dhabi).",
        ],
      },
      {
        kind: "cards",
        h2: "Access notes for Abu Dhabi districts",
        intro: "What usually decides how long moving day takes is access. These are the things to tell us for your area.",
        items: [
          { icon: "🌉", h: "Al Reem Island", p: "High-rise living reached by bridges. Book the service lift and loading bay with building management, and avoid the peak traffic hours." },
          { icon: "🏡", h: "Khalifa City and Al Shamkha", p: "Villa plots with large garages and outdoor areas. Send the villa number and a nearby landmark, and expect outdoor loading." },
          { icon: "🎢", h: "Yas and Saadiyat Island", p: "Gated communities and managed buildings. Ask for the move permit and gate pass before fixing the date." },
          { icon: "🏢", h: "Al Khalidiyah and Al Bateen", p: "Central streets where truck parking is limited. Tell us where a truck can stop and whether there is a service entrance." },
          { icon: "🌊", h: "Al Raha", p: "Waterfront towers and townhouses. Confirm the loading area and lift booking with your community management." },
          { icon: "🏭", h: "Mussafah", p: "Mixed homes, workshops and business units. Tell us about heavy equipment, ramps and the loading door." },
        ],
      },
      {
        kind: "prose",
        h2: "Moving cost in Abu Dhabi",
        paras: [
          "Your final price depends on volume, access (floor, lift and parking) and distance. A studio and a villa are different jobs, and a move to Dubai is priced differently from one that stays in the emirate.",
          "A free survey gives you a clear figure before moving day. For what drives the number and how to compare quotes, read [what movers cost in Abu Dhabi](/moving-storage-abu-dhabi/moving-cost).",
        ],
      },
      {
        kind: "steps",
        h2: "How it works",
        items: [
          { h: "Tell us about your move", p: "Dates, both addresses and home size." },
          { h: "Survey and quote", p: "We list everything being moved and send a quote." },
          { h: "Packing", p: "Every box labelled by room; fragile items padded and marked." },
          { h: "Moving day", p: "Load, transport, unload and reassemble." },
          { h: "Storage if needed", p: "Items go straight to secure storage and come back when you call." },
        ],
      },
      {
        kind: "checklist",
        h2: "Before you move: Abu Dhabi checklist",
        items: [
          "Ask your building or community for move-out and move-in approval and book the service lift.",
          "Arrange disconnection and reconnection of electricity and water with your utility provider.",
          "Register your new tenancy on Tawtheeq once the new lease is signed.",
          "Measure large furniture against doorways and lifts in the new home.",
          "Set aside documents, valuables and medicines to carry yourself.",
        ],
      },
      {
        kind: "prose",
        h2: "Areas we collect from in Abu Dhabi",
        paras: [
          "Al Reem Island · Al Raha · Yas Island · Saadiyat Island · Khalifa City · Al Shamkha · Al Khalidiyah · Al Mushrif · Al Bateen · Mussafah",
          "Not listed does not mean not covered. Send us the address, or see our [Abu Dhabi locations](/locations/abu-dhabi) for lift slots and access in each district.",
        ],
      },
      {
        kind: "checklist",
        h2: "Why choose SafeStorage in Abu Dhabi",
        items: [
          "Moving and storage from one company, with no hand-offs between providers.",
          "A clear written quote after a survey.",
          "The same team for Dubai and Abu Dhabi, which helps on intercity moves.",
          "Door-to-door storage: we collect and return, and you never visit a warehouse.",
        ],
      },
      {
        kind: "prose",
        h2: "Packing for an Abu Dhabi move",
        paras: [
          "Packing is where most moving-day problems start, so agree who is doing what before the date. With a full pack, the crew boxes the kitchen, wardrobes, books and loose items, wraps the furniture and labels each carton by room. If you would rather pack your own boxes, we still handle the large pieces: beds and wardrobes are taken apart, the fixings are bagged and kept with the frame, and mirrors and glass tops are wrapped on their own.",
          "If you pack yourself, keep boxes small enough to lift, put heavy things such as books in the smallest cartons, fill empty space so the sides do not collapse, and write the room on two sides. Empty and defrost the fridge the day before, drain the washing machine, and use up or give away food that will not travel. Anything plumbed or wired into the wall, such as an air conditioner or a built-in cooker, needs a technician to disconnect it first.",
        ],
      },
      {
        kind: "prose",
        h2: "What to send for an accurate quote",
        paras: [
          "Send both addresses, the floor at each end, whether there is a service lift, your preferred date and a list or a short video walk-through of what is moving. Say which items are unusually large, heavy or fragile, such as a piano, a marble table or gym equipment, and whether anything is staying behind or going into storage. The more of this we know in advance, the less likely the crew is to arrive with the wrong truck or too few people.",
          "When you compare moving companies in Abu Dhabi, check what each figure covers: packing materials, dismantling and reassembly, the number of crew, transport and storage. A lower number that leaves out half of these is not a like-for-like quote.",
        ],
      },
      {
        kind: "prose",
        h2: "When to book, and what can change the date",
        paras: [
          "Month-ends, weekends and the weeks around the school year are the busiest time for moving in Abu Dhabi, because many leases end together. Book one to two weeks ahead if you can, and earlier for a villa or an office. Start by confirming the date you must hand back the keys and the date you can enter the new place, then check the lift and permit windows at both buildings.",
          "If those dates do not meet, say so when you ask for the quote. Storing part or all of the load is easier to plan in advance than to arrange on the day. In summer, ask for an early start so the loading is done before the hottest hours, and keep candles, electronics and medicines with you. Keep a phone number handy for both building managers, so a lift booking or gate pass can be sorted quickly if the timing slips.",
        ],
      },
    ],
    // The site renders and marks up at most 5 FAQs per page (faq-accordion MAX_FAQS).
    faqs: [
      {
        q: "How much do movers in Abu Dhabi charge?",
        a: "It depends on home size, volume and access. A free survey gives you an exact quote before moving day.",
      },
      {
        q: "Do you move from Abu Dhabi to Dubai?",
        a: "Yes. We handle moves between Abu Dhabi and Dubai, usually completed the same day for apartments.",
      },
      {
        q: "Do you pack everything?",
        a: "Yes, if you choose a full-pack move. You can also pack yourself and have us move only the furniture and boxes.",
      },
      {
        q: "Can you store my belongings from Abu Dhabi?",
        a: "Yes. We collect from your address and store part or all of your items at our warehouse in Dubai, then deliver them when you're ready. We don't run an Abu Dhabi warehouse.",
      },
      {
        q: "How early should I book?",
        a: "One to two weeks is ideal, and earlier for end-of-month or weekend moves.",
      },
    ],
    serviceType: "Moving company",
    areaServed: "Abu Dhabi",
    schemaDescription:
      "Packing, collection, transport and storage for homes, villas and offices in Abu Dhabi, booked as one job.",
    cta: {
      h2: "Get a free quote",
      p: "Tell us your move date, addresses and home size and we'll arrange a free survey.",
    },
    siblings: [
      "/moving-storage-abu-dhabi/house-movers",
      "/moving-storage-abu-dhabi/villa-movers",
      "/moving-storage-abu-dhabi/office-movers",
      "/moving-storage-abu-dhabi/furniture-movers",
      "/moving-storage-abu-dhabi/moving-cost",
    ],
  },
]
