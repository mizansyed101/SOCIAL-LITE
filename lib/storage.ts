import { createClient } from '@/utils/supabase/server';

export interface InspirationItem {
  id: string;
  userId: string;
  title: string;
  content: string;
  url: string;
  status: 'pending' | 'rejected' | 'curated';
  createdAt: string;
}

export interface PostQueueItem {
  id: string;
  userId: string;
  inspirationId: string;
  content: string;
  platform: 'Twitter' | 'Threads' | 'All';
  status: 'scheduled' | 'posted';
  scheduledTime: string;
}

export interface UserStats {
  reach: number;
  sentiment: string;
  growth: number;
}

export interface UserProfile {
  voice_title: string;
  description: string;
  keywords: string[];
}

// Helper to get Supabase client and current user
async function getSupabaseAndUser() {
  const supabase = await createClient();
  if (!supabase) return { supabase: null, user: null };
  const { data: { user } } = await supabase.auth.getUser();
  return { supabase, user };
}

// Inspiration Actions
export async function addInspiration(item: Partial<InspirationItem>) {
  const { supabase, user } = await getSupabaseAndUser();
  if (!supabase || !user) return null;

  const { data, error } = await supabase
    .from('inspirations')
    .insert([{
      user_id: user.id,
      title: item.title || "Untitled Inspiration",
      content: item.content || "",
      url: item.url || "",
      status: 'pending'
    }])
    .select()
    .single();

  if (error) {
    console.error("Supabase: Error adding inspiration", error);
    return null;
  }
  return {
    ...data,
    userId: data.user_id,
    createdAt: data.created_at
  };
}

export async function getInspiration() {
  const { supabase, user } = await getSupabaseAndUser();
  if (!supabase || !user) return [];

  const { data, error } = await supabase
    .from('inspirations')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) {
    console.error("Supabase: Error fetching inspirations", error);
    return [];
  }
  
  return (data || []).map(item => ({
    id: item.id,
    userId: item.user_id,
    title: item.title,
    content: item.content,
    url: item.url,
    status: item.status,
    createdAt: item.created_at
  }));
}

export async function removeInspiration(id: string) {
  const { supabase, user } = await getSupabaseAndUser();
  if (!supabase || !user) return;

  const { error } = await supabase
    .from('inspirations')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id);

  if (error) console.error("Supabase: Error removing inspiration", error);
}

// Queue Actions
export async function promoteToQueue(inspirationId: string, content: string) {
  const { supabase, user } = await getSupabaseAndUser();
  if (!supabase || !user) return null;

  // Insert into posts
  const { data: post, error: postError } = await supabase
    .from('posts')
    .insert([{
      user_id: user.id,
      inspiration_id: inspirationId,
      content,
      platform: 'All',
      status: 'scheduled',
      scheduled_time: new Date(Date.now() + 1000 * 60 * 60 * 2).toISOString()
    }])
    .select()
    .single();

  if (postError) {
    console.error("Supabase: Error promoting to queue", postError);
    return null;
  }

  // Update inspiration status
  await supabase
    .from('inspirations')
    .update({ status: 'curated' })
    .eq('id', inspirationId)
    .eq('user_id', user.id);

  // Update stats (simulated growth)
  const { data: stats } = await supabase.from('user_stats').select('*').eq('user_id', user.id).single();
  if (stats) {
    await supabase.from('user_stats').update({
      growth: Number(stats.growth) + 0.5,
      reach: Number(stats.reach) + Math.floor(Math.random() * 100)
    }).eq('user_id', user.id);
  }

  return {
    ...post,
    userId: post.user_id,
    inspirationId: post.inspiration_id,
    scheduledTime: post.scheduled_time
  };
}

export async function getQueue() {
  const { supabase, user } = await getSupabaseAndUser();
  if (!supabase || !user) return [];

  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) {
    console.error("Supabase: Error fetching queue", error);
    return [];
  }
  
  return (data || []).map(item => ({
    id: item.id,
    userId: item.user_id,
    inspirationId: item.inspiration_id,
    content: item.content,
    platform: item.platform,
    status: item.status,
    scheduledTime: item.scheduled_time
  }));
}

export async function removeFromQueue(id: string) {
  const { supabase, user } = await getSupabaseAndUser();
  if (!supabase || !user) return;

  const { error } = await supabase
    .from('posts')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id);

  if (error) console.error("Supabase: Error removing from queue", error);
}

// Profile Actions
export async function updateProfile(profile: Partial<UserProfile>) {
  const { supabase, user } = await getSupabaseAndUser();
  if (!supabase || !user) return null;

  const { data, error } = await supabase
    .from('user_profiles')
    .upsert({
      id: user.id,
      ...profile,
      updated_at: new Date().toISOString()
    })
    .select()
    .single();

  if (error) {
    console.error("Supabase: Error updating profile", error);
    return null;
  }
  return data;
}

export async function getProfile() {
  const { supabase, user } = await getSupabaseAndUser();
  if (!supabase || !user) return null;

  const { data, error } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  if (error && error.code !== 'PGRST116') { // PGRST116 is not found
    console.error("Supabase: Error fetching profile", error);
  }
  
  return data || {
    voice_title: "Aura Curator",
    description: "A minimalist digital art and architectural design curator focusing on brutalism and soft lighting.",
    keywords: ["Minimalism", "Architectural", "Brutalist", "Soft Lighting", "Digital Essence"]
  };
}

// Stats Actions
export async function getStats() {
  const { supabase, user } = await getSupabaseAndUser();
  if (!supabase || !user) return { reach: 0, sentiment: 'Neutral', growth: 0 };

  const { data, error } = await supabase
    .from('user_stats')
    .select('*')
    .eq('user_id', user.id)
    .single();

  if (error && error.code !== 'PGRST116') {
    console.error("Supabase: Error fetching stats", error);
  }

  return data || {
    reach: 12400,
    sentiment: "Positive",
    growth: 12.5
  };
}
