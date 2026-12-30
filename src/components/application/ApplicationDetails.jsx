
import {
  X,
  User,
  Mail,
  Phone,
  MapPin,
  BriefcaseBusiness,
  GraduationCap,
  Code2,
  FileText,
  CalendarDays,
} from "lucide-react";

import ApplicationStatusBadge from "./ApplicationStatusBadge";

const formatDate = (date) => {
  if (!date) return "Not provided";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Not provided";
  }

  return parsedDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const DetailItem = ({ label, children }) => (
  <div className="min-w-0">
    <p className="mb-1 text-xs font-medium text-slate-400">
      {label}
    </p>
    <div className="break-words text-sm text-slate-700">
      {children || "Not provided"}
    </div>
  </div>
);

const DetailSection = ({ title, icon: Icon, children }) => (
  <section className="rounded-xl border border-slate-200 p-5">
    <div className="mb-5 flex items-center gap-2">
      <Icon size={19} className="text-blue-600" />
      <h3 className="font-semibold text-slate-800">
        {title}
      </h3>
    </div>

    {children}
  </section>
);

const ApplicationDetails = ({
  application,
  onClose,
}) => {
  if (!application) return null;

  const skills = (application.skills || "")
    .split(/[,\n]/)
    .map((skill) => skill.trim())
    .filter(Boolean);

  const experiences = application.experiences || [];
  const education = application.education || [];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-3 backdrop-blur-sm sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="application-details-title"
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-7">
          <div>
            <h2
              id="application-details-title"
              className="text-lg font-bold text-slate-900"
            >
              Application Details
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Reference: {application.id || "N/A"}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close application details"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="space-y-5 overflow-y-auto p-5 sm:p-7">

          {/* Application Status */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 p-4">
            <div>
              <p className="text-xs font-medium text-slate-400">
                Application Status
              </p>

              <div className="mt-2">
                <ApplicationStatusBadge
                  status={application.status || "Submitted"}
                />
              </div>
            </div>

            <div className="text-right">
              <p className="text-xs font-medium text-slate-400">
                Submitted On
              </p>

              <p className="mt-2 flex items-center gap-1 text-sm font-medium text-slate-700">
                <CalendarDays size={15} />
                {formatDate(application.submittedAt)}
              </p>
            </div>
          </div>

          {/* Personal Information */}
          <DetailSection
            title="Personal Information"
            icon={User}
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <DetailItem label="Full Name">
                {application.firstName} {application.lastName}
              </DetailItem>

              <DetailItem label="Email">
                <Mail size={14} className="mr-1 inline" />
                {application.email}
              </DetailItem>

              <DetailItem label="Phone">
                <Phone size={14} className="mr-1 inline" />
                {application.phone}
              </DetailItem>

              <DetailItem label="Location">
                <MapPin size={14} className="mr-1 inline" />
                {application.location}
              </DetailItem>

              <DetailItem label="LinkedIn">
                {application.linkedin ? (
                  <a
                    href={application.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    View Profile
                  </a>
                ) : (
                  "Not provided"
                )}
              </DetailItem>

              <DetailItem label="Portfolio">
                {application.portfolio ? (
                  <a
                    href={application.portfolio}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    Visit Website
                  </a>
                ) : (
                  "Not provided"
                )}
              </DetailItem>
            </div>
          </DetailSection>

          {/* Work Experience */}
          <DetailSection
            title="Work Experience"
            icon={BriefcaseBusiness}
          >
            {application.hasNoExperience ? (
              <p className="text-sm text-slate-500">
                No previous work experience.
              </p>
            ) : experiences.length === 0 ? (
              <p className="text-sm text-slate-500">
                No experience information provided.
              </p>
            ) : (
              <div className="space-y-5">
                {experiences
                  .filter((item) => item.jobTitle || item.company)
                  .map((item, index) => (
                    <div
                      key={index}
                      className="border-b border-slate-100 pb-4 last:border-0 last:pb-0"
                    >
                      <h4 className="font-semibold text-slate-800">
                        {item.jobTitle || "Job title not provided"}
                      </h4>

                      <p className="mt-1 text-sm text-slate-600">
                        {item.company || "Company not provided"}
                        {" · "}
                        {item.employmentType || "Employment type not provided"}
                      </p>

                      <p className="mt-2 text-xs text-slate-400">
                        {item.startDate || "Start date not provided"}
                        {" — "}
                        {item.currentlyWorking
                          ? "Present"
                          : item.endDate || "End date not provided"}
                      </p>

                      {item.location && (
                        <p className="mt-2 text-sm text-slate-500">
                          {item.location}
                        </p>
                      )}

                      {item.description && (
                        <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-600">
                          {item.description}
                        </p>
                      )}
                    </div>
                  ))}
              </div>
            )}
          </DetailSection>

          {/* Education */}
          <DetailSection
            title="Education"
            icon={GraduationCap}
          >
            {education.length === 0 ? (
              <p className="text-sm text-slate-500">
                No education information provided.
              </p>
            ) : (
              <div className="space-y-5">
                {education
                  .filter((item) => item.school || item.degree)
                  .map((item, index) => (
                    <div
                      key={index}
                      className="border-b border-slate-100 pb-4 last:border-0 last:pb-0"
                    >
                      <h4 className="font-semibold text-slate-800">
                        {item.degree || "Degree not provided"}
                        {item.fieldOfStudy
                          ? ` in ${item.fieldOfStudy}`
                          : ""}
                      </h4>

                      <p className="mt-1 text-sm text-slate-600">
                        {item.school || "School not provided"}
                      </p>

                      <p className="mt-2 text-xs text-slate-400">
                        {item.startDate || "Start date not provided"}
                        {" — "}
                        {item.currentlyStudying
                          ? "Present"
                          : item.endDate || "End date not provided"}
                      </p>
                    </div>
                  ))}
              </div>
            )}
          </DetailSection>

          {/* Skills */}
          <DetailSection title="Skills" icon={Code2}>
            {skills.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <span
                    key={`${skill}-${index}`}
                    className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500">
                No skills provided.
              </p>
            )}
          </DetailSection>

          {/* Resume */}
          <DetailSection title="Resume" icon={FileText}>
            {application.resume?.name ? (
              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                  <FileText size={22} />
                </div>

                <div className="min-w-0">
                  <p className="break-all text-sm font-semibold text-slate-800">
                    {application.resume.name}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {application.resume.size
                      ? `${(application.resume.size / (1024 * 1024)).toFixed(2)} MB`
                      : "File size unavailable"}
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-slate-500">
                No resume information available.
              </p>
            )}

            <p className="mt-3 text-xs text-slate-400">
              Only resume metadata is stored in this frontend demo. The original file is not available for download.
            </p>
          </DetailSection>

        </div>

        {/* Footer */}
        <div className="border-t border-slate-100 px-5 py-4 text-right sm:px-7">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-slate-100 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ApplicationDetails;
