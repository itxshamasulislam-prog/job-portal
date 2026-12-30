
import { supabase } from "../lib/supabaseClient";

const RESUME_BUCKET = "resumes";

// Upload resume to Supabase Storage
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

// Submit a new job application
export const submitApplication = async (
  applicationData,
  userId,
  jobId = null
) => {
  let uploadedResume = null;

  try {
    // Debug: Check whether resume is received as a File
    console.log("Application data:", applicationData);
    console.log("Resume received:", applicationData.resume);
    console.log(
      "Is resume a File?",
      applicationData.resume instanceof File
    );

    // Validate resume before uploading
    if (!(applicationData.resume instanceof File)) {
      throw new Error(
        "Invalid resume file. Please upload your resume again."
      );
    }

    // Upload resume to Supabase Storage
    uploadedResume = await uploadResume(
      applicationData.resume,
      userId
    );

    // Prepare application data for Supabase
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

      // Store resume metadata in the applications table
      resume: uploadedResume,

      status: "Submitted",
    };

    // Insert application into Supabase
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
    // Remove uploaded resume if application insertion fails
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
