import {
  User,
  BriefcaseBusiness,
  GraduationCap,
  Code2,
  Mail,
  Phone,
  MapPin,
  Link2,
  FileText,
} from "lucide-react";

const ReviewApplication = ({ data }) => {
  const skills = data.skills
    .split(/[,\n]/)
    .map((skill) => skill.trim())
    .filter(Boolean);

  return (
    <section>
      <div className="mb-7">
        <h2 className="text-xl font-bold text-slate-900">
          Review Your Application
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Please check your details before submitting your application.
        </p>
      </div>

      <div className="space-y-6">
        {/* Personal Information */}
        <ReviewSection title="Personal Information" icon={User}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <ReviewItem label="Full Name">
              {data.firstName} {data.lastName}
            </ReviewItem>

            <ReviewItem label="Email">
              <Mail size={14} className="mr-1 inline" />
              {data.email}
            </ReviewItem>

            <ReviewItem label="Phone">
              <Phone size={14} className="mr-1 inline" />
              {data.phone}
            </ReviewItem>

            <ReviewItem label="Location">
              <MapPin size={14} className="mr-1 inline" />
              {data.location}
            </ReviewItem>

            <ReviewItem label="LinkedIn">
  <Link2 size={14} className="mr-1 inline" />
  {data.linkedin || "Not provided"}
   </ReviewItem>

            <ReviewItem label="Portfolio">
              {data.portfolio || "Not provided"}
            </ReviewItem>
          </div>
        </ReviewSection>

        {/* Work Experience */}
        <ReviewSection title="Work Experience" icon={BriefcaseBusiness}>
          {data.hasNoExperience ? (
            <p className="text-sm text-slate-600">
              No previous work experience.
            </p>
          ) : (
            <div className="space-y-4">
              {data.experiences
                .filter((item) => item.jobTitle || item.company)
                .map((item, index) => (
                  <div
                    key={index}
                    className="border-b border-slate-100 pb-4 last:border-0 last:pb-0"
                  >
                    <h4 className="font-semibold text-slate-800">
                      {item.jobTitle}
                    </h4>

                    <p className="mt-1 text-sm text-slate-600">
                      {item.company} · {item.employmentType}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      {item.startDate || "Start date not provided"} —{" "}
                      {item.currentlyWorking
                        ? "Present"
                        : item.endDate || "End date not provided"}
                    </p>

                    {item.location && (
                      <p className="mt-1 text-sm text-slate-500">
                        {item.location}
                      </p>
                    )}

                    {item.description && (
                      <p className="mt-2 whitespace-pre-wrap text-sm text-slate-600">
                        {item.description}
                      </p>
                    )}
                  </div>
                ))}
            </div>
          )}
        </ReviewSection>

        {/* Education */}
        <ReviewSection title="Education" icon={GraduationCap}>
          <div className="space-y-4">
            {data.education.map((item, index) => (
              <div
                key={index}
                className="border-b border-slate-100 pb-4 last:border-0 last:pb-0"
              >
                <h4 className="font-semibold text-slate-800">
                  {item.degree} in {item.fieldOfStudy}
                </h4>

                <p className="mt-1 text-sm text-slate-600">
                  {item.school}
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  {item.startDate} —{" "}
                  {item.currentlyStudying ? "Present" : item.endDate}
                </p>
              </div>
            ))}
          </div>
        </ReviewSection>

        {/* Skills */}
        <ReviewSection title="Skills" icon={Code2}>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <span
                key={`${skill}-${index}`}
                className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700"
              >
                {skill}
              </span>
            ))}
          </div>
        </ReviewSection>


        {/* Resume */}
<ReviewSection title="Resume" icon={FileText}>
  <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-4">
    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
      <FileText size={22} />
    </div>

    <div className="min-w-0">
      <p className="truncate text-sm font-semibold text-slate-800">
        {data.resume?.name || "No resume uploaded"}
      </p>

      {data.resume && (
        <p className="mt-1 text-xs text-slate-500">
          {(data.resume.size / (1024 * 1024)).toFixed(2)} MB
        </p>
      )}
    </div>
  </div>
</ReviewSection>

      </div>

      <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <p className="text-sm leading-6 text-amber-800">
          Please make sure all your information is accurate. Once submitted,
          this demo application will be saved in your browser.
        </p>
      </div>
    </section>
  );
};

const ReviewSection = ({ title, icon: Icon, children }) => (
  <div className="rounded-xl border border-slate-200 p-5">
    <div className="mb-5 flex items-center gap-2">
      <Icon size={19} className="text-blue-600" />
      <h3 className="font-semibold text-slate-800">{title}</h3>
    </div>
    {children}
  </div>
);

const ReviewItem = ({ label, children }) => (
  <div className="min-w-0">
    <p className="mb-1 text-xs font-medium text-slate-400">{label}</p>
    <p className="break-words text-sm text-slate-700">{children}</p>
  </div>
);

export default ReviewApplication;