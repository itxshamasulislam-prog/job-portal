
import { supabase } from "../lib/supabaseClient";

// Fetch all jobs from Supabase
export const getJobs = async () => {
  const { data, error } = await supabase
    .from("jobs")
    .select("*")
    .order("posted_at", { ascending: false });

  if (error) {
    throw error;
  }

  return data.map((job) => ({
    id: job.id,
    title: job.title,
    company: job.company,
    location: job.location,
    workplace: job.workplace,
    type: job.type,
    experience: job.experience,
    salaryMin: Number(job.salary_min),
    salaryMax: Number(job.salary_max),
    salary: job.salary,
    category: job.category,
    description: job.description,
    skills: job.skills || [],
    postedDaysAgo: Math.floor(
      (Date.now() - new Date(job.posted_at).getTime()) /
        (1000 * 60 * 60 * 24)
    ),
  }));
};

// Fetch a single job using its ID
export const getJobById = async (id) => {
  const { data, error } = await supabase
    .from("jobs")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    throw error;
  }

  return {
    id: data.id,
    title: data.title,
    company: data.company,
    location: data.location,
    workplace: data.workplace,
    type: data.type,
    experience: data.experience,
    salaryMin: Number(data.salary_min),
    salaryMax: Number(data.salary_max),
    salary: data.salary,
    category: data.category,
    description: data.description,
    skills: data.skills || [],
    postedDaysAgo: Math.floor(
      (Date.now() - new Date(data.posted_at).getTime()) /
        (1000 * 60 * 60 * 24)
    ),
  };
};
