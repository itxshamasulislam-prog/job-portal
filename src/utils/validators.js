
import { z } from "zod";

const experienceSchema = z.object({
  jobTitle: z.string(),
  company: z.string(),
  employmentType: z.string(),
  location: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  currentlyWorking: z.boolean(),
  description: z.string(),
});

const educationSchema = z.object({
  school: z.string(),
  degree: z.string(),
  fieldOfStudy: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  currentlyStudying: z.boolean(),
});

export const applicationSchema = z.object({
  // Personal Information
  firstName: z.string().trim().min(2, "First name must contain at least 2 characters"),
  lastName: z.string().trim().min(2, "Last name must contain at least 2 characters"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z.string().trim().min(7, "Please enter a valid phone number"),
  location: z.string().trim().min(2, "Please enter your current location"),

  linkedin: z.string().trim().refine(
    (value) => value === "" || /^https?:\/\/(www\.)?linkedin\.com\/.+/i.test(value),
    "Please enter a valid LinkedIn URL"
  ),

  portfolio: z.string().trim().refine(
    (value) => value === "" || /^https?:\/\/.+\..+/i.test(value),
    "Please enter a valid portfolio URL"
  ),

  // Work Experience
  hasNoExperience: z.boolean(),

  experiences: z.array(experienceSchema).superRefine((items, ctx) => {
    items.forEach((item, index) => {
      const hasAnyValue = Object.entries(item).some(([key, value]) => {
        if (key === "currentlyWorking") return value === true;
        return typeof value === "string" && value.trim() !== "";
      });

      if (!hasAnyValue) return;

      const requiredFields = [
        ["jobTitle", "Job title is required"],
        ["company", "Company name is required"],
        ["startDate", "Start date is required"],
      ];

      requiredFields.forEach(([field, message]) => {
        if (!item[field]?.trim()) {
          ctx.addIssue({
            code: "custom",
            path: [index, field],
            message,
          });
        }
      });

      if (!item.currentlyWorking && !item.endDate) {
        ctx.addIssue({
          code: "custom",
          path: [index, "endDate"],
          message: "End date is required",
        });
      }
    });
  }),

  // Education
  education: z.array(educationSchema).min(1, "Add at least one education record")
    .superRefine((items, ctx) => {
      items.forEach((item, index) => {
        const requiredFields = [
          ["school", "School or university is required"],
          ["degree", "Degree is required"],
          ["fieldOfStudy", "Field of study is required"],
          ["startDate", "Start date is required"],
        ];

        requiredFields.forEach(([field, message]) => {
          if (!item[field]?.trim()) {
            ctx.addIssue({
              code: "custom",
              path: [index, field],
              message,
            });
          }
        });

        if (!item.currentlyStudying && !item.endDate) {
          ctx.addIssue({
            code: "custom",
            path: [index, "endDate"],
            message: "End date is required",
          });
        }
      });
    }),

  // Skills
  skills: z.string().trim().min(2, "Please enter your skills"),

  // Resume
resume: z
  .instanceof(File, {
    message: "Please upload your resume.",
  })
  .refine(
    (file) => file.size <= 5 * 1024 * 1024,
    "Resume must not exceed 5 MB."
  )
  .refine(
    (file) => {
      const extension = file.name.split(".").pop()?.toLowerCase();

      return ["pdf", "doc", "docx"].includes(extension);
    },
    "Only PDF, DOC and DOCX files are allowed."
  ), 
});
