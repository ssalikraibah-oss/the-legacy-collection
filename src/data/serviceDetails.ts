export const serviceDetails = {
  websiteDevelopment: {
    offeringLabel: "WEBSITE TYPES",
    offerings: [
      "Business and corporate websites",
      "Landing pages",
      "Restaurant and hotel websites",
      "Tourism and portfolio websites",
      "E-commerce",
      "Booking and enquiry websites",
      "Website redesign",
    ],
    solution:
      "We organise the offer, customer journey and visual direction before building a responsive website around the actions your visitors need to take.",
    related: ["brandingCreative", "contentCreation", "digitalSetup"],
  },
  socialManagement: {
    offeringLabel: "SOCIAL SUPPORT",
    offerings: [
      "Instagram and Facebook",
      "TikTok",
      "Content strategy",
      "Content calendars",
      "Captions and scheduling",
      "Community management",
      "Reporting",
      "Campaign management",
    ],
    solution:
      "We establish a practical publishing rhythm, consistent creative direction and clear review points so your channels stay active without becoming disconnected.",
    related: ["contentCreation", "brandingCreative", "digitalSetup"],
  },
  brandingCreative: {
    offeringLabel: "BRAND OUTPUTS",
    offerings: [
      "Logo design",
      "Brand identity",
      "Brand guidelines",
      "Typography and colour systems",
      "Business profiles",
      "Marketing collateral",
      "Promotional artwork",
      "Advertising creatives",
    ],
    solution:
      "We turn the business idea into a coherent visual system that can be used confidently across profiles, websites, campaigns and everyday communication.",
    related: ["websiteDevelopment", "contentCreation", "digitalSetup"],
  },
  contentCreation: {
    offeringLabel: "CONTENT TYPES",
    offerings: [
      "Promotional videos",
      "Reels",
      "TikTok editing",
      "Short-form content",
      "Social graphics",
      "Advertising creatives",
      "AI-assisted visuals",
      "Campaign concepts",
      "Creative direction",
    ],
    solution:
      "We plan and produce focused creative assets around a clear campaign message, audience and channel rather than creating disconnected pieces.",
    related: ["socialManagement", "brandingCreative", "websiteDevelopment"],
  },
  digitalSetup: {
    offeringLabel: "DIGITAL SETUP",
    offerings: [
      "Google Business Profile assistance",
      "WhatsApp Business setup",
      "Social account setup",
      "Business email assistance",
      "Digital brand setup",
      "Online presence setup",
      "Basic enquiry systems",
    ],
    solution:
      "We help organise the essential profiles, tools and enquiry paths that make a business easier to find, contact and manage online.",
    related: ["websiteDevelopment", "socialManagement", "brandingCreative"],
  },
} as const;
