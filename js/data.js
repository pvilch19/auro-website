/* =========================================================
   AURO — Content data model
   ---------------------------------------------------------
   Single source of truth for editable homepage content: hero
   copy, sample-work cards, factual service cards, the service
   list, the "created for modern hospitality" list, the process
   steps, and FAQ.

   HONESTY NOTE: every project referenced here is a CONCEPT /
   DEMONSTRATION piece, not a completed, verified client
   engagement. Titles are labeled "Concept" for this reason, and
   the disclaimer below is shown wherever concept work appears.
   Do not add real client names, locations, or outcomes here
   until Auro has written permission to publish them.
   ========================================================= */

window.AURO_DATA = {

  conceptDisclaimer: "Concept projects use properly licensed imagery or materials used with permission and are presented for portfolio demonstration only.",

  hero: {
    label: "Premium video content for hospitality, travel, and short-term rentals.",
    headline: "Make every property impossible to scroll past.",
    supporting: "Auro transforms property photography, raw footage, and brand assets into cinematic videos for Airbnb hosts, hotels, resorts, and hospitality brands.",
    ctaPrimary: { label: "View Our Work", href: "#selected-work" },
    ctaSecondary: { label: "Start a Project", href: "contact.html" }
  },

  /* ---- Selected Work — 3 sample video cards near the top of
     the homepage. All three are placeholder MP4s generated for
     this build; replace with real graded footage before launch. ---- */
  sampleWork: [
    {
      title: "Coastal Villa Concept",
      conceptLabel: "Concept Project",
      duration: "0:06",
      platform: "Instagram Reels · Website",
      poster: "images/sample-work/coastal-villa-concept.jpg",
      video: "videos/sample-coastal-villa-concept.mp4"
    },
    {
      title: "Boutique Hotel Concept",
      conceptLabel: "Concept Project",
      duration: "0:06",
      platform: "Website · YouTube",
      poster: "images/sample-work/boutique-hotel-concept.jpg",
      video: "videos/sample-boutique-hotel-concept.mp4"
    },
    {
      title: "Luxury Cabin Concept",
      conceptLabel: "Concept Project",
      duration: "0:06",
      platform: "TikTok · Instagram Reels",
      poster: "images/sample-work/luxury-cabin-concept.jpg",
      video: "videos/sample-luxury-cabin-concept.mp4"
    }
  ],

  /* ---- Factual service cards — replaces the earlier unverified
     performance statistics. Every claim here is operational and
     checkable, not a performance outcome. ---- */
  serviceCards: [
    {
      title: "24–48 Hours",
      description: "Fast introductory delivery after approved materials are received."
    },
    {
      title: "Multiple Formats",
      description: "Content can be prepared for Reels, TikTok, Shorts, and websites."
    },
    {
      title: "No New Shoot Required",
      description: "The introductory service uses existing professional photography and approved assets."
    },
    {
      title: "Private Preview",
      description: "Request a complimentary watermarked concept before purchasing."
    },
    {
      title: "Clear Revisions",
      description: "Every paid package includes a defined revision allowance."
    },
    {
      title: "Remote Production",
      description: "AURO can work with properties and hospitality businesses internationally."
    }
  ],

  /* ---- Services — what Auro actually offers, in plain terms.
     Links back to packages.html for pricing. ---- */
  services: [
    {
      name: "Property Films",
      description: "Cinematic property stories that showcase spaces, amenities, atmosphere, and location."
    },
    {
      name: "Airbnb & Vacation Rental Videos",
      description: "Listing-focused videos designed to improve presentation and help hosts stand out."
    },
    {
      name: "Hotel & Resort Content",
      description: "Hospitality-focused videos covering rooms, amenities, dining, and experiences."
    },
    {
      name: "Reels & Short-Form Content",
      description: "Fast, polished vertical videos for Instagram, Facebook, and YouTube Shorts."
    },
    {
      name: "TikTok Content",
      description: "Hook-driven property and travel content built for discovery and sharing."
    },
    {
      name: "AI-Enhanced Walkthroughs",
      description: "Motion-enhanced videos built from property images and existing footage."
    },
    {
      name: "Social Campaigns",
      description: "Coordinated video packages for launches, promotions, and seasonal offers."
    },
    {
      name: "Editing & Repurposing",
      description: "Professional editing and multi-platform content from footage the client already owns."
    }
  ],

  /* ---- Created for Modern Hospitality — replaces the previous
     logo marquee, which implied specific client/brand relationships
     that have not been confirmed. This is an honest, text-based
     description of who the service is built for. ---- */
  createdFor: {
    heading: "Created for modern hospitality",
    supporting: "AURO is built for the people and teams behind hospitality and travel properties — not for a specific named client list.",
    items: [
      "Vacation rentals",
      "Boutique hotels",
      "Luxury villas",
      "Resorts and retreats",
      "Property managers",
      "Real-estate professionals"
    ]
  },

  process: [
    {
      title: "Share Your Property",
      description: "Send your website, property photographs, logo, and the features you would like to highlight."
    },
    {
      title: "Approve the Direction",
      description: "Select the preferred mood, platform, video length, and promotional focus."
    },
    {
      title: "Receive Your Video",
      description: "Review the watermarked draft, request the included revision, and receive the final approved video."
    }
  ],

  freePreview: {
    heading: "See Your Property in Motion",
    supporting: "Request a complimentary private preview using photographs you own or are authorized to provide. The preview is watermarked and comes with no obligation to purchase.",
    ctaLabel: "Request My Free Preview",
    finePrint: "Available for selected properties. Preview concepts are not published publicly without permission."
  },

  faq: [
    {
      q: "How does the free preview work?",
      a: "After receiving permission, AURO creates a private, watermarked concept using a small selection of approved property photographs."
    },
    {
      q: "Do you visit the property?",
      a: "No. AURO's introductory service creates videos remotely using professional photographs and branding materials supplied or authorized by the client."
    },
    {
      q: "Can you guarantee more bookings?",
      a: "No marketing service can guarantee bookings or revenue. AURO creates polished promotional content designed to strengthen a property's presentation across digital platforms."
    },
    {
      q: "Will the video perfectly reproduce the property?",
      a: "AI-assisted movement may occasionally produce minor visual inconsistencies. Every draft must be reviewed and approved by the client before publication."
    },
    {
      q: "What platforms can I use the video on?",
      a: "Depending on the selected package, videos may be formatted for Instagram Reels, TikTok, YouTube Shorts, websites, and other agreed promotional channels."
    },
    {
      q: "How quickly will I receive the video?",
      a: "Most introductory projects are delivered within 24–48 hours after all approved materials and project details are received."
    }
  ],

  categories: []

};
