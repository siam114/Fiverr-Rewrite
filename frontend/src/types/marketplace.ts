export interface Category {
  slug: string;
  name: string;
  description: string;
  iconName:
    | "code"
    | "palette"
    | "megaphone"
    | "pen-tool"
    | "video"
    | "sparkles"
    | "music"
    | "briefcase";
}

export interface SellerSummary {
  name: string;
  username: string;
  level: "Top Rated" | "Level 2" | "Level 1" | "New Seller";
  initials: string;
}

export interface GigPackage {
  tier: "Basic" | "Standard" | "Premium";
  price: number;
  deliveryDays: number;
  summary: string;
  features: string[];
}

export interface Gig {
  id: string;
  slug: string;
  title: string;
  categorySlug: string;
  categoryLabel: string;
  startingPrice: number;
  rating: number;
  reviewCount: number;
  accentGradient: string;
  seller: SellerSummary;
  packages: GigPackage[];
}
