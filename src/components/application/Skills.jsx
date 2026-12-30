import { Code2 } from "lucide-react";

const Skills = ({ register, errors }) => {
  return (
    <section>
      <div className="mb-7">
        <h2 className="text-xl font-bold text-slate-900">
          Skills & Expertise
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Highlight the technical and professional skills that make you a good candidate.
        </p>
      </div>

      <div>
        <label
          htmlFor="skills"
          className="mb-2 block text-sm font-semibold text-slate-700"
        >
          Your Skills
        </label>

        <div
          className={`rounded-xl border bg-white p-4 ${
            errors.skills ? "border-red-400" : "border-slate-200"
          }`}
        >
          <div className="mb-3 flex items-center gap-2 text-slate-400">
            <Code2 size={19} />
            <span className="text-xs font-medium">
              Technical and professional skills
            </span>
          </div>

          <textarea
            id="skills"
            {...register("skills")}
            rows={6}
            placeholder="React.js, JavaScript, HTML, CSS, Tailwind CSS, Git..."
            className="w-full resize-y text-sm text-slate-800 outline-none placeholder:text-slate-400"
          />

          <p className="mt-3 text-xs text-slate-400">
            Separate your skills using commas or new lines.
          </p>
        </div>

        {errors.skills && (
          <p className="mt-1.5 text-xs text-red-500">
            {errors.skills.message}
          </p>
        )}
      </div>

      <div className="mt-6 rounded-xl bg-blue-50 p-4">
        <h3 className="text-sm font-semibold text-blue-900">
          Example skills
        </h3>
        <p className="mt-2 text-sm leading-6 text-blue-800">
          React.js, JavaScript, TypeScript, Next.js, Tailwind CSS,
          REST APIs, Git, Problem Solving, Communication
        </p>
      </div>
    </section>
  );
};

export default Skills;