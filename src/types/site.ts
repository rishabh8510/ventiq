export interface BrandConfig {
  name: string;
  logoWhite: string;
  logoDark: string;
  favicon: string;
  phone: string;
  phoneAlt: string;
  footerPhone: string;
  email: string;
  address: string;
}

export interface NavItem {
  name: string;
  href: string;
}

export interface HeroConfig {
  badge: string;
  title: string;
  description: string;
  primaryBtn: {
    text: string;
    href: string;
  };
  secondaryBtn: {
    text: string;
    href: string;
  };
  badgeYear: string;
  badgeText: string;
  bannerImage: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  icon: string;
  description: string;
  points: string[];
  buttonText: string;
  link: string;
}

export interface ServicesConfig {
  subtitle: string;
  title: string;
  items: ServiceItem[];
  bottomLink: string;
}

export interface AboutFeature {
  title: string;
  desc: string;
}

export interface AboutConfig {
  subtitle: string;
  title: string;
  description: string;
  features: AboutFeature[];
  phone: string;
  phoneLabel: string;
  buttonText: string;
  experience: string;
  experienceText: string;
  images: {
    main: string;
    side1: string;
    side2: string;
  };
}

export interface ProjectItem {
  id: number;
  title: string;
  category: string;
  raised?: string;
  image: string;
}

export interface ProjectsConfig {
  subtitle: string;
  title: string;
  items: ProjectItem[];
}

export interface WhyChooseUsItem {
  title: string;
  desc: string;
}

export interface WhyChooseUsConfig {
  subtitle: string;
  title: string;
  items: WhyChooseUsItem[];
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number | string;
  period?: string;
  popular?: boolean;
  features: string[];
  buttonText?: string;
}

export interface PricingConfig {
  subtitle: string;
  title: string;
  description: string;
  plans: PricingPlan[];
}

export interface TestimonialItem {
  id?: number;
  name: string;
  role: string;
  image: string;
  rating?: number;
  quote?: string;
  text?: string;
}

export interface TestimonialsConfig {
  subtitle: string;
  title: string;
  items: TestimonialItem[];
}

export interface JourneyTabDetails {
  title: string;
  desc?: string;
  description?: string;
  bullets: string[];
}

export interface JourneyConfig {
  subtitle: string;
  title: string;
  cards: {
    title: string;
    description: string;
    image: string;
  }[];
  tabs: {
    mission: JourneyTabDetails;
    vision: JourneyTabDetails;
    philosophy: JourneyTabDetails;
  };
}

export interface CtaStat {
  value: number;
  suffix?: string;
  label: string;
}

export interface CtaConfig {
  title: string;
  description: string;
  stats: CtaStat[];
  buttonText: string;
}

export interface BlogPost {
  id: number;
  title: string;
  date: string;
  day?: string;
  month?: string;
  author: string;
  comments?: number;
  image: string;
  snippet?: string;
}

export interface BlogConfig {
  subtitle: string;
  title: string;
  posts: BlogPost[];
}

export interface NewsletterConfig {
  title: string;
  description: string;
  placeholder: string;
  buttonText: string;
}

export interface FooterConfig {
  description: string;
  companyLinks: { name: string; href: string }[];
  servicesLinks: { name: string; href: string }[];
  contact: {
    phone: string;
    email: string;
    address: string;
  };
  copyright: string;
}

export interface FeatureGridItem {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface SiteData {
  brand: BrandConfig;
  navigation: NavItem[];
  hero: HeroConfig;
  services: ServicesConfig;
  about: AboutConfig;
  projects: ProjectsConfig;
  whyChooseUs: WhyChooseUsConfig;
  pricing: PricingConfig;
  testimonials: TestimonialsConfig;
  journey: JourneyConfig;
  featuresGrid?: FeatureGridItem[];
  cta: CtaConfig;
  blog: BlogConfig;
  newsletter: NewsletterConfig;
  footer: FooterConfig;
}
