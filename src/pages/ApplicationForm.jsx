
import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  Send,
} from "lucide-react";

import FormProgress from "../components/application/FormProgress";
import PersonalInformation from "../components/application/PersonalInformation";
import WorkExperience from "../components/application/WorkExperience";
import Education from "../components/application/Education";
import Skills from "../components/application/Skills";
import ResumeUpload from "../components/application/ResumeUpload";
import ReviewApplication from "../components/application/ReviewApplication";

import { applicationSchema } from "../utils/validators";

const initialValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  location: "",
  linkedin: "",
  portfolio: "",

  hasNoExperience: false,

  experiences: [
    {
      jobTitle: "",
      company: "",
      employmentType: "Full-time",
      location: "",
      startDate: "",
      endDate: "",
      currentlyWorking: false,
      description: "",
    },
  ],

  education: [
    {
      school: "",
      degree: "",
      fieldOfStudy: "",
      startDate: "",
      endDate: "",
      currentlyStudying: false,
    },
  ],

  skills: "",
  resume: null,
};

const ApplicationForm = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [submittedApplication, setSubmittedApplication] = useState(null);

  const {
    register,
    control,
    trigger,
    getValues,
    setValue,
    watch,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(applicationSchema),
    defaultValues: initialValues,
    mode: "onTouched",
    shouldUnregister: false,
  });

  // Work Experience
  const {
    fields: experienceFields,
    append: appendExperience,
    remove: removeExperience,
  } = useFieldArray({
    control,
    name: "experiences",
  });

  // Education
  const {
    fields: educationFields,
    append: appendEducation,
    remove: removeEducation,
  } = useFieldArray({
    control,
    name: "education",
  });

  // Navigate to next step
  const handleNext = async () => {
    let fieldsToValidate = [];

    if (currentStep === 1) {
      fieldsToValidate = [
        "firstName",
        "lastName",
        "email",
        "phone",
        "location",
        "linkedin",
        "portfolio",
      ];
    }

    if (currentStep === 2) {
      fieldsToValidate = ["hasNoExperience", "experiences"];
    }

    if (currentStep === 3) {
      fieldsToValidate = ["education"];
    }

    if (currentStep === 4) {
      fieldsToValidate = ["skills"];
    }

    if (currentStep === 5) {
      fieldsToValidate = ["resume"];
    }

    const isValid = await trigger(fieldsToValidate);

    if (isValid) {
      setCurrentStep((previous) => Math.min(previous + 1, 6));
    }
  };

  // Navigate to previous step
  const handlePrevious = () => {
    setCurrentStep((previous) => Math.max(previous - 1, 1));
  };

  // Submit application
  const onSubmit = (data) => {
    // Store resume metadata rather than the raw File object.
    const resumeMetadata = data.resume
      ? {
          name: data.resume.name,
          size: data.resume.size,
          type: data.resume.type,
          lastModified: data.resume.lastModified,
        }
      : null;

    const application = {
      ...data,
      resume: resumeMetadata,
      id: `APP-${Date.now()}`,
      submittedAt: new Date().toISOString(),
      status: "Submitted",
    };

    try {
      const existingApplications = JSON.parse(
        localStorage.getItem("careerhub_applications") || "[]"
      );

      const applications = Array.isArray(existingApplications)
        ? existingApplications
        : [];

      applications.push(application);

      localStorage.setItem(
        "careerhub_applications",
        JSON.stringify(applications)
      );

      setSubmittedApplication(application);
    } catch (error) {
      console.error("Unable to save application:", error);

      alert(
        "Your application could not be saved. Please check your browser storage and try again."
      );
    }
  };

  // Success screen
  if (submittedApplication) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
        <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">

          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-600">
            <CheckCircle2 size={36} />
          </div>

          <h1 className="text-2xl font-bold text-slate-900">
            Application Submitted!
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Your application has been saved successfully in this browser.
          </p>

          <div className="mt-6 rounded-xl bg-slate-50 p-4 text-left">
            <p className="text-xs font-medium text-slate-400">
              Application Reference
            </p>

            <p className="mt-1 font-semibold text-slate-800">
              {submittedApplication.id}
            </p>

            <p className="mt-3 text-xs font-medium text-slate-400">
              Applicant
            </p>

            <p className="mt-1 text-sm font-medium text-slate-800">
              {submittedApplication.firstName}{" "}
              {submittedApplication.lastName}
            </p>

            <p className="mt-3 text-xs font-medium text-slate-400">
              Resume
            </p>

            <p className="mt-1 text-sm font-medium text-slate-800">
              {submittedApplication.resume?.name || "Not provided"}
            </p>

            <p className="mt-3 text-xs font-medium text-slate-400">
              Status
            </p>

            <p className="mt-1 text-sm font-semibold text-green-600">
              {submittedApplication.status}
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.location.assign("/jobs")}
            className="mt-7 w-full rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Explore More Jobs
          </button>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">

        {/* Page Heading */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white">
            <BriefcaseBusiness size={27} />
          </div>

          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Complete Your Application
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Take the next step in your career journey. Fill in your information below.
          </p>
        </div>

        {/* Form Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">

          <div className="mb-10">
            <FormProgress currentStep={currentStep} />
          </div>

          {/* Step 1: Personal Information */}
          {currentStep === 1 && (
            <PersonalInformation
              register={register}
              errors={errors}
            />
          )}

          {/* Step 2: Work Experience */}
          {currentStep === 2 && (
            <WorkExperience
              register={register}
              errors={errors}
              fields={experienceFields}
              append={appendExperience}
              remove={removeExperience}
              watch={watch}
            />
          )}

          {/* Step 3: Education */}
          {currentStep === 3 && (
            <Education
              register={register}
              errors={errors}
              fields={educationFields}
              append={appendEducation}
              remove={removeEducation}
              watch={watch}
            />
          )}

          {/* Step 4: Skills */}
          {currentStep === 4 && (
            <Skills
              register={register}
              errors={errors}
            />
          )}

          {/* Step 5: Resume Upload */}
          {currentStep === 5 && (
            <ResumeUpload
              resume={watch("resume")}
              setValue={setValue}
              error={errors.resume}
            />
          )}

          {/* Step 6: Review Application */}
          {currentStep === 6 && (
            <ReviewApplication
              data={getValues()}
            />
          )}

          {/* Navigation */}
          <div className="mt-10 flex items-center justify-between border-t border-slate-100 pt-6">

            <button
              type="button"
              onClick={handlePrevious}
              disabled={currentStep === 1 || isSubmitting}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft size={17} />
              Previous
            </button>

            {/* Continue: Steps 1 to 5 */}
            {currentStep < 6 && (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Continue
                <ArrowRight size={17} />
              </button>
            )}

            {/* Submit: Step 6 */}
            {currentStep === 6 && (
              <button
                type="button"
                onClick={handleSubmit(onSubmit)}
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:opacity-50"
              >
                <Send size={17} />
                Submit Application
              </button>
            )}

          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          Your application information is stored locally in this demo.
        </p>

      </div>
    </div>
  );
};

export default ApplicationForm;
