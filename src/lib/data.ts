import { FALLBACK_PROJECTS, FALLBACK_SERVICES, FALLBACK_TESTIMONIALS } from "./fallback-data";
import { getSupabase } from "./supabase";
import type { Project, Service, Testimonial } from "./types";

// Each loader returns database rows when Supabase is configured. If it isn't set up yet
// (or a request fails) it returns the built-in sample content so the site never breaks.

export async function getServices(): Promise<Service[]> {
  const db = getSupabase();
  if (!db) return FALLBACK_SERVICES;
  const { data, error } = await db
    .from("services")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });
  if (error) {
    console.error("getServices failed:", error.message);
    return FALLBACK_SERVICES;
  }
  return data as Service[];
}

export async function getProjects(): Promise<Project[]> {
  const db = getSupabase();
  if (!db) return FALLBACK_PROJECTS;
  const { data, error } = await db
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) {
    console.error("getProjects failed:", error.message);
    return FALLBACK_PROJECTS;
  }
  return data as Project[];
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const db = getSupabase();
  if (!db) return FALLBACK_TESTIMONIALS;
  const { data, error } = await db
    .from("testimonials")
    .select("*")
    .eq("is_approved", true)
    .order("created_at", { ascending: false });
  if (error) {
    console.error("getTestimonials failed:", error.message);
    return FALLBACK_TESTIMONIALS;
  }
  return data as Testimonial[];
}
