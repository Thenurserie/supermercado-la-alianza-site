// TODO: Wire up to Directus
// Mock Supabase client — returns static demo data from mockData.ts

import { categories, products } from './mockData';

export interface Category {
  id: string;
  name: string;
  name_es: string;
  slug: string;
  description: string;
  description_es: string;
  image_url: string;
  display_order: number;
  featured: boolean;
  created_at: string;
}

export interface Product {
  id: string;
  category_id: string;
  name: string;
  name_es: string;
  slug: string;
  description: string;
  description_es: string;
  price: number;
  compare_at_price: number | null;
  image_url: string;
  stock_quantity: number;
  is_best_seller: boolean;
  is_new_arrival: boolean;
  is_alcohol: boolean;
  rating: number;
  review_count: number;
  created_at: string;
  updated_at: string;
}

// Static data store keyed by table name
const tables: Record<string, any[]> = {
  products,
  categories,
  newsletter_subscribers: [],
  delivery_zones: [],
  coupons: [],
  order_items: [],
  loyalty_transactions: [],
  loyalty_points: [],
  site_config: [],
};

function createQueryBuilder(tableName: string) {
  const filters: Array<{ field: string; value: any }> = [];
  let orderField: string | null = null;
  let orderAscending = true;
  let limitCount: number | null = null;
  let isCount = false;

  function resolve() {
    let result = [...(tables[tableName] || [])];

    for (const f of filters) {
      result = result.filter((item) => item[f.field] === f.value);
    }

    if (orderField) {
      const field = orderField;
      const asc = orderAscending;
      result.sort((a, b) => {
        if (a[field] < b[field]) return asc ? -1 : 1;
        if (a[field] > b[field]) return asc ? 1 : -1;
        return 0;
      });
    }

    if (limitCount !== null) {
      result = result.slice(0, limitCount);
    }

    if (isCount) {
      return { data: null, error: null, count: result.length };
    }

    return { data: result, error: null, count: result.length };
  }

  const builder: any = {
    select: (_columns?: string, options?: any) => {
      if (options?.count === 'exact') {
        isCount = true;
      }
      return builder;
    },
    insert: () => Promise.resolve({ data: null, error: null }),
    update: () => builder,
    delete: () => builder,
    eq: (field: string, value: any) => {
      filters.push({ field, value });
      return builder;
    },
    neq: () => builder,
    gt: () => builder,
    lt: () => builder,
    gte: () => builder,
    lte: () => builder,
    like: () => builder,
    ilike: () => builder,
    in: () => builder,
    order: (field: string, options?: { ascending?: boolean }) => {
      orderField = field;
      orderAscending = options?.ascending ?? true;
      return builder;
    },
    limit: (count: number) => {
      limitCount = count;
      return builder;
    },
    range: () => builder,
    single: () => {
      const result = resolve();
      return Promise.resolve({ data: result.data?.[0] ?? null, error: null });
    },
    maybeSingle: () => {
      const result = resolve();
      return Promise.resolve({ data: result.data?.[0] ?? null, error: null });
    },
    then: (onFulfilled: any, onRejected?: any) => {
      const result = resolve();
      return Promise.resolve(result).then(onFulfilled, onRejected);
    },
  };

  return builder;
}

const mockSubscription = { unsubscribe: () => {} };

const mockAdminUser = {
  id: 'admin-demo-001',
  email: 'admin@supermercadolaalianza.com',
  role: 'admin',
};

// Track current mock session so sign-out actually clears state
let mockSession: { user: any } | null = null;

export const supabase = {
  from: (table: string) => createQueryBuilder(table),
  rpc: () => Promise.resolve({ data: null, error: null, count: 0 }),
  auth: {
    getSession: () => Promise.resolve({ data: { session: mockSession }, error: null }),
    onAuthStateChange: () => ({ data: { subscription: mockSubscription } }),
    signInWithPassword: ({ email }: { email: string }) => {
      const user = { id: `member-${Date.now()}`, email };
      mockSession = { user };
      return Promise.resolve({ data: { user, session: { user } }, error: null });
    },
    signUp: ({ email }: { email: string }) => {
      const user = { id: `member-${Date.now()}`, email };
      mockSession = { user };
      return Promise.resolve({ data: { user, session: { user } }, error: null });
    },
    signOut: () => {
      mockSession = null;
      return Promise.resolve({ error: null });
    },
    admin: {
      getUserById: () => Promise.resolve({ data: { user: mockAdminUser }, error: null }),
    },
  },
} as any;
