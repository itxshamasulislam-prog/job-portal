import { BriefcaseBusiness, Plus, Trash2 } from "lucide-react";

const WorkExperience = ({
  register,
  errors,
  fields,
  append,
  remove,
  watch,
}) => {
  const hasNoExperience = watch("hasNoExperience");

  return (
    <section>
      <div className="mb-7">
        <h2 className="text-xl font-bold text-slate-900">
          Work Experience
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Add your previous or current employment details.
        </p>
      </div>

      <label className="mb-6 flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <input
          type="checkbox"
          {...register("hasNoExperience")}
          className="h-4 w-4 accent-blue-600"
        />
        <span className="text-sm font-medium text-slate-700">
          I don't have any work experience yet
        </span>
      </label>

      {!hasNoExperience && (
        <div className="space-y-6">
          {fields.map((field, index) => {
            const prefix = `experiences.${index}`;
            const current = watch(`${prefix}.currentlyWorking`);

            return (
              <div
                key={field.id}
                className="rounded-xl border border-slate-200 p-5"
              >
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="font-semibold text-slate-800">
                    Experience {index + 1}
                  </h3>

                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="flex items-center gap-1 text-sm font-medium text-red-500 hover:text-red-700"
                  >
                    <Trash2 size={16} />
                    Remove
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <Field
                    label="Job Title"
                    error={errors.experiences?.[index]?.jobTitle}
                  >
                    <input
                      {...register(`${prefix}.jobTitle`)}
                      placeholder="e.g. React Developer"
                      className="field-input"
                    />
                  </Field>

                  <Field
                    label="Company"
                    error={errors.experiences?.[index]?.company}
                  >
                    <input
                      {...register(`${prefix}.company`)}
                      placeholder="Company name"
                      className="field-input"
                    />
                  </Field>

                  <Field label="Employment Type">
                    <select
                      {...register(`${prefix}.employmentType`)}
                      className="field-input"
                    >
                      <option value="Full-time">Full-time</option>
                      <option value="Part-time">Part-time</option>
                      <option value="Contract">Contract</option>
                      <option value="Internship">Internship</option>
                      <option value="Freelance">Freelance</option>
                    </select>
                  </Field>

                  <Field label="Location">
                    <input
                      {...register(`${prefix}.location`)}
                      placeholder="City, Country"
                      className="field-input"
                    />
                  </Field>

                  <Field
                    label="Start Date"
                    error={errors.experiences?.[index]?.startDate}
                  >
                    <input
                      type="month"
                      {...register(`${prefix}.startDate`)}
                      className="field-input"
                    />
                  </Field>

                  <Field
                    label="End Date"
                    error={errors.experiences?.[index]?.endDate}
                  >
                    <input
                      type="month"
                      disabled={current}
                      {...register(`${prefix}.endDate`)}
                      className="field-input disabled:bg-slate-100"
                    />
                  </Field>

                  <div className="md:col-span-2">
                    <label className="flex items-center gap-2 text-sm text-slate-700">
                      <input
                        type="checkbox"
                        {...register(`${prefix}.currentlyWorking`)}
                        className="accent-blue-600"
                      />
                      I currently work here
                    </label>
                  </div>

                  <Field label="Job Description">
                    <textarea
                      {...register(`${prefix}.description`)}
                      rows={4}
                      placeholder="Describe your responsibilities and achievements..."
                      className="field-input resize-y"
                    />
                  </Field>
                </div>
              </div>
            );
          })}

          <button
            type="button"
            onClick={() =>
              append({
                jobTitle: "",
                company: "",
                employmentType: "Full-time",
                location: "",
                startDate: "",
                endDate: "",
                currentlyWorking: false,
                description: "",
              })
            }
            className="flex items-center gap-2 rounded-xl border border-blue-200 px-4 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
          >
            <Plus size={17} />
            Add Another Experience
          </button>
        </div>
      )}

      <style>{`
        .field-input {
          width: 100%;
          border: 1px solid #e2e8f0;
          border-radius: 0.75rem;
          padding: 0.75rem;
          font-size: 0.875rem;
          outline: none;
          background: white;
        }
        .field-input:focus {
          border-color: #2563eb;
          box-shadow: 0 0 0 2px #dbeafe;
        }
      `}</style>
    </section>
  );
};

const Field = ({ label, error, children }) => (
  <div>
    <label className="mb-2 block text-sm font-semibold text-slate-700">
      {label}
    </label>
    {children}
    {error && (
      <p className="mt-1 text-xs text-red-500">{error.message}</p>
    )}
  </div>
);

export default WorkExperience;