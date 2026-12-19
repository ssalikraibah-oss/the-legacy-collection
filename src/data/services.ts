export const services = [
  { key: "websiteDevelopment", name: "Website Development", slug: "website-development", baseUsd: 299, interval: "project" },
  { key: "socialManagement", name: "Social Media Management", slug: "social-media-management", baseUsd: 249, interval: "month" },
  { key: "brandingCreative", name: "Branding & Creative Design", slug: "branding-creative-design", baseUsd: 249, interval: "project" },
  { key: "contentCreation", name: "Content Creation", slug: "content-creation", baseUsd: 149, interval: "project" },
  { key: "digitalSetup", name: "Digital Business Setup", slug: "digital-business-setup", baseUsd: 99, interval: "project" },
] as const;

export const additionalOfferings = [
  { key: "socialMediaDesigns", name: "Social Media Designs", baseUsd: 79 },
  { key: "logoDesign", name: "Logo Design", baseUsd: 99 },
  { key: "landingPage", name: "Landing Page Website", baseUsd: 299 },
  { key: "businessWebsite", name: "Business Website", baseUsd: 599 },
  { key: "ecommerceWebsite", name: "E-commerce Website", baseUsd: 899 },
  { key: "completePresence", name: "Complete Digital Presence", baseUsd: 999 },
] as const;

export type QuoteOption = {
  key: string;
  name: string;
  priceUsd: number | null;
  interval?: "month";
  custom?: true;
};

export type QuoteGroup = {
  key: string;
  name: string;
  options: readonly QuoteOption[];
};

export const quoteEstimatorGroups: readonly QuoteGroup[] = [
  {
    key: "website",
    name: "Website",
    options: [
      { key: "landingPage", name: "Landing Page Website", priceUsd: 299 },
      { key: "businessWebsite", name: "Business Website", priceUsd: 599 },
      { key: "ecommerceWebsite", name: "E-commerce Website", priceUsd: 899 },
      { key: "websiteRedesign", name: "Website redesign", priceUsd: null, custom: true },
      { key: "additionalFeatures", name: "Additional features", priceUsd: null, custom: true },
    ],
  },
  {
    key: "social",
    name: "Social media",
    options: [
      { key: "socialManagement", name: "Social Media Management", priceUsd: 249, interval: "month" },
      { key: "socialPlatforms", name: "Platforms", priceUsd: null, custom: true },
      { key: "socialContent", name: "Content requirements", priceUsd: null, custom: true },
      { key: "socialReels", name: "Reels", priceUsd: null, custom: true },
      { key: "socialReporting", name: "Reporting", priceUsd: null, custom: true },
    ],
  },
  {
    key: "branding",
    name: "Branding",
    options: [
      { key: "brandingCreative", name: "Branding & Creative Design", priceUsd: 249 },
      { key: "logoDesign", name: "Logo Design", priceUsd: 99 },
      { key: "brandGuidelines", name: "Brand guidelines", priceUsd: null, custom: true },
      { key: "marketingCollateral", name: "Marketing collateral", priceUsd: null, custom: true },
    ],
  },
  {
    key: "content",
    name: "Content",
    options: [
      { key: "contentCreation", name: "Content Creation", priceUsd: 149 },
      { key: "socialMediaDesigns", name: "Social Media Designs", priceUsd: 79 },
      { key: "contentVideos", name: "Promotional videos", priceUsd: null, custom: true },
      { key: "contentReels", name: "Reels and short-form editing", priceUsd: null, custom: true },
      { key: "contentCampaign", name: "Promotional campaigns", priceUsd: null, custom: true },
    ],
  },
  {
    key: "digitalSetup",
    name: "Digital business setup",
    options: [
      { key: "digitalSetup", name: "Digital Business Setup", priceUsd: 99 },
      { key: "googleBusiness", name: "Google Business Profile assistance", priceUsd: null, custom: true },
      { key: "whatsappBusiness", name: "WhatsApp Business setup", priceUsd: null, custom: true },
      { key: "socialProfiles", name: "Social profile setup", priceUsd: null, custom: true },
      { key: "businessEmail", name: "Business email assistance", priceUsd: null, custom: true },
      { key: "digitalPresence", name: "Digital presence assistance", priceUsd: null, custom: true },
    ],
  },
] as const;

export const pricingOptions = [
  ...services.map((service) => ({
    key: service.key,
    name: service.name,
    baseUsd: service.baseUsd,
  })),
  ...additionalOfferings,
] as const;
