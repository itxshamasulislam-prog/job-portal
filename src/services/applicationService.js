
import { supabase } from "../lib/supabaseClient";

const RESUME_BUCKET = "resumes";

// ==========================================
// Upload Resume to Supabase Storage
// ==========================================
const uploadResume = async (file, userId) => {
  if (!file) {
    throw new Error("Resume file is missing.");
  }

  const sanitizedFileName = file.name.replace(
    /[^a-zA-Z0-9._-]/g,
    "_"
  );

  const filePath = `${userId}/${crypto.randomUUID()}-${sanitizedFileName}`;

  const { data, error } = await supabase.storage
    .from(RESUME_BUCKET)
    .upload(filePath, file, {
      cacheControl: "3600",
      contentType: file.type || "application/octet-stream",
      upsert: false,
    });

  if (error) {
    throw error;
  }

  return {
    path: data.path,
    name: file.name,
    size: file.size,
    type: file.type,
    lastModified: file.lastModified,
  };
};

// ==========================================
// Submit New Job Application
// ==========================================
export const submitApplication = async (
  applicationData,
  userId,
  jobId = null
) => {
  let uploadedResume = null;

  try {
    console.log("Application data:", applicationData);
    console.log("Resume received:", applicationData.resume);
    console.log(
      "Is resume a File?",
      applicationData.resume instanceof File
    );

    if (!(applicationData.resume instanceof File)) {
      throw new Error(
        "Invalid resume file. Please upload your resume again."
      );
    }

    uploadedResume = await uploadResume(
      applicationData.resume,
      userId
    );

    const applicationPayload = {
      user_id: userId,
      job_id: jobId || null,

      first_name: applicationData.firstName,
      last_name: applicationData.lastName,
      email: applicationData.email,
      phone: applicationData.phone,
      location: applicationData.location,
      linkedin: applicationData.linkedin,
      portfolio: applicationData.portfolio,

      has_no_experience: applicationData.hasNoExperience,

      experiences: applicationData.experiences || [],
      education: applicationData.education || [],

      skills: applicationData.skills,

      resume: uploadedResume,

      status: "Submitted",
    };

    const { data, error } = await supabase
      .from("applications")
      .insert([applicationPayload])
      .select()
      .single();

    if (error) {
      throw error;
    }

    console.log("Application submitted successfully:", data);

    return data;
  } catch (error) {
    if (uploadedResume?.path) {
      const { error: cleanupError } = await supabase.storage
        .from(RESUME_BUCKET)
        .remove([uploadedResume.path]);

      if (cleanupError) {
        console.error(
          "Resume cleanup failed:",
          cleanupError
        );
      }
    }

    console.error("Application submission failed:", error);

    throw error;
  }
};

// ==========================================
// Fetch Applications for Logged-in User
// ==========================================
export const getApplicationsByUser = async (userId) => {
  if (!userId) {
    throw new Error("User ID is required to fetch applications.");
  }

  const { data, error } = await supabase
    .from("applications")
    .select("*")
    .eq("user_id", userId)
    .order("submitted_at", {
      ascending: false,
    });

  if (error) {
    console.error("Error fetching applications:", error);
    throw error;
  }

  return data || [];
};

// ==========================================
// Generate Secure Resume Download URL
// ==========================================
export const getResumeDownloadUrl = async (filePath) => {
  if (!filePath) {
    throw new Error("Resume file path is missing.");
  }

  const { data, error } = await supabase.storage
    .from(RESUME_BUCKET)
    .createSignedUrl(filePath, 60);

  if (error) {
    console.error("Resume download URL error:", error);
    throw error;
  }

  return data.signedUrl;
};
 
// ==========================================
// Fetch Single Application by ID
// ==========================================
export const getApplicationById = async (applicationId) => {
  if (!applicationId) {
    throw new Error("Application ID is required.");
  }

  const { data, error } = await supabase
    .from("applications")
    .select("*")
    .eq("id", applicationId)
    .single();

  if (error) {
    console.error("Error fetching application:", error);
    throw error;
  }

  return data;
};
