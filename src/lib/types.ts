export type Service = {
  id: string;
  title: string;
  slug: string;
  description: string;
  image_url: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  category: string;
  cover_image_url: string | null;
  images: string[];
  is_featured: boolean;
  created_at: string;
};

export type Testimonial = {
  id: string;
  customer_name: string;
  location: string | null;
  rating: number;
  message: string;
  is_approved: boolean;
  created_at: string;
};
