// TODO: Wire up to Directus
// Mock Supabase client - returns empty data for all queries

const mockResult = { data: null, error: null, count: 0 };

const mockQueryBuilder: any = {
  select: () => mockQueryBuilder,
  insert: () => Promise.resolve(mockResult),
  update: () => mockQueryBuilder,
  delete: () => mockQueryBuilder,
  eq: () => mockQueryBuilder,
  neq: () => mockQueryBuilder,
  gt: () => mockQueryBuilder,
  lt: () => mockQueryBuilder,
  gte: () => mockQueryBuilder,
  lte: () => mockQueryBuilder,
  like: () => mockQueryBuilder,
  ilike: () => mockQueryBuilder,
  in: () => mockQueryBuilder,
  order: () => mockQueryBuilder,
  limit: () => mockQueryBuilder,
  range: () => mockQueryBuilder,
  single: () => Promise.resolve(mockResult),
  maybeSingle: () => Promise.resolve(mockResult),
  then: (resolve: any) => resolve(mockResult),
};

const mockSubscription = { unsubscribe: () => {} };

export const supabase = {
  from: () => mockQueryBuilder,
  rpc: () => Promise.resolve(mockResult),
  auth: {
    getSession: () => Promise.resolve({ data: { session: null }, error: null }),
    onAuthStateChange: () => ({ data: { subscription: mockSubscription } }),
    signInWithPassword: () => Promise.resolve({ data: { user: null, session: null }, error: null }),
    signUp: () => Promise.resolve({ data: { user: null, session: null }, error: null }),
    signOut: () => Promise.resolve({ error: null }),
    admin: {
      getUserById: () => Promise.resolve({ data: { user: null }, error: null }),
    },
  },
} as any;

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image_url: string;
  display_order: number;
  featured: boolean;
  created_at: string;
}

export interface Product {
  id: string;
  category_id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  compare_at_price: number | null;
  image_url: string;
  stock_quantity: number;
  is_best_seller: boolean;
  is_new_arrival: boolean;
  rating: number;
  review_count: number;
  created_at: string;
  updated_at: string;
}
