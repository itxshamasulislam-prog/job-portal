import { GraduationCap, Plus, Trash2 } from "lucide-react";

const Education = ({ register, errors, fields, append, remove, watch }) => {
  return (
    <section>
      <div className="mb-7">
        <h2 className="text-xl font-bold text-slate-900">
          Education
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Add your academic qualifications.
        </p>
      </div>

      <div className="space-y-6">
        {fields.map((field, index) => {
          const prefix = `education.${index}`;
          const current = watch(`${prefix}.currentlyStudying`);

          return (
            <div
              key={field.id}
              className="rounded-xl border border-slate-200 p-5"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <GraduationCap size={20} className="text-blue-600" />
                  <h3 className="font-semibold text-slate-800">
                    Education {index + 1}
                  </h3>
                </div>

                {fields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="flex items-center gap-1 text-sm text-red-500"
                  >
                    <Trash2 size={16} />
                    Remove
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <Field
                  label="School / University"
                  error={errors.education?.[index]?.school}
                >
                  <input
                    {...register(`${prefix}.school`)}
                    placeholder="University name"
                    className="field-input"
                  />
                </Field>

                <Field
                  label="Degree"
                  error={errors.education?.[index]?.degree}
                >
                  <select
                    {...register(`${prefix}.degree`)}
                    className="field-input"
                  >
                    <option value="">Select degree</option>
                    <option value="High School">High School</option>
                    <option value="Diploma">Diploma</option>
                    <option value="Bachelor's">Bachelor's</option>
                    <option value="Master's">Master's</option>
                    <option value="MPhil">MPhil</option>
                    <option value="PhD">PhD</option>
                    <option value="Other">Other</option>
                  </select>
                </Field>

                <Field
                  label="Field of Study"
                  error={errors.education?.[index]?.fieldOfStudy}
                >
                  <input
                    {...register(`${prefix}.fieldOfStudy`)}
                    placeholder="e.g. Software Engineering"
                    className="field-input"
                  />
                </Field>

                <Field
                  label="Start Date"
                  error={errors.education?.[index]?.startDate}
                >
                  <input
                    type="month"
                    {...register(`${prefix}.startDate`)}
                    className="field-input"
                  />
                </Field>

                <Field
                  label="End Date"
                  error={errors.education?.[index]?.endDate}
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
                      {...register(`${prefix}.currentlyStudying`)}
                      className="accent-blue-600"
                    />
                    I am currently studying here
                  </label>
                </div>
              </div>
            </div>
          );
        })}

        <button
          type="button"
          onClick={() =>
            append({
              school: "",
              degree: "",
              fieldOfStudy: "",
              startDate: "",
              endDate: "",
              currentlyStudying: false,
            })
          }
          className="flex items-center gap-2 rounded-xl border border-blue-200 px-4 py-3 text-sm font-semibold text-blue-600 hover:bg-blue-50"
        >
          <Plus size={17} />
          Add Another Education
        </button>
      </div>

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

export default Education;