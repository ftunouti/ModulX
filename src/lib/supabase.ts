// Mock Supabase client for MVP preview
export const supabase = {
  auth: {
    getSession: async () => ({ data: { session: null }, error: null }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
    signInWithPassword: async () => ({ data: null, error: { message: 'Supabase disabled for MVP' } }),
    signUp: async () => ({ data: null, error: { message: 'Supabase disabled for MVP' } }),
    signOut: async () => ({ error: null }),
  },
  from: () => ({
    select: () => ({ single: () => Promise.resolve({ data: null, error: { message: 'Supabase disabled' } }) }),
    insert: () => ({ select: () => ({ single: () => Promise.resolve({ data: null, error: { message: 'Supabase disabled' } }) }) }),
    update: () => ({ eq: () => ({ select: () => ({ single: () => Promise.resolve({ data: null, error: { message: 'Supabase disabled' } }) }) }) }),
  }),
  storage: {
    from: () => ({
      upload: () => Promise.resolve({ error: { message: 'Supabase disabled' } }),
      remove: () => Promise.resolve({ error: null }),
      getPublicUrl: () => ({ data: { publicUrl: '' } }),
    }),
  },
};