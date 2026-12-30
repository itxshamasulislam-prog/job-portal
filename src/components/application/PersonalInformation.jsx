import { User, Mail, Phone, MapPin, Globe, Link2 } from "lucide-react";

const PersonalInformation = ({ register, errors }) => {
  const fields = [
    {
      name: "firstName",
      label: "First Name",
      placeholder: "Enter your first name",
      type: "text",
      icon: User,
    },
    {
      name: "lastName",
      label: "Last Name",
      placeholder: "Enter your last name",
      type: "text",
      icon: User,
    },
    {
      name: "email",
      label: "Email Address",
      placeholder: "example@email.com",
      type: "email",
      icon: Mail,
    },
    {
      name: "phone",
      label: "Phone Number",
      placeholder: "+92 300 1234567",
      type: "tel",
      icon: Phone,
    },
    {
      name: "location",
      label: "Current Location",
      placeholder: "City, Country",
      type: "text",
      icon: MapPin,
    },
    {
      name: "linkedin",
      label: "LinkedIn Profile",
      placeholder: "https://linkedin.com/in/your-profile",
      type: "url",
      icon: Link2,
      optional: true,
    },
    {
      name: "portfolio",
      label: "Portfolio Website",
      placeholder: "https://yourportfolio.com",
      type: "url",
      icon: Globe,
      optional: true,
    },
  ];

  return (
    <section>
      <div className="mb-7">
        <h2 className="text-xl font-bold text-slate-900">
          Personal Information
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Tell us a little about yourself.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {fields.map((field) => {
          const Icon = field.icon;
          const error = errors[field.name];

          return (
            <div
              key={field.name}
              className={field.optional ? "md:col-span-2" : ""}
            >
              <label
                htmlFor={field.name}
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                {field.label}
                {field.optional && (
                  <span className="ml-1 font-normal text-slate-400">
                    (Optional)
                  </span>
                )}
              </label>

              <div
                className={`flex items-center rounded-xl border bg-white ${
                  error ? "border-red-400" : "border-slate-200"
                }`}
              >
                <Icon size={18} className="ml-4 shrink-0 text-slate-400" />

                <input
                  id={field.name}
                  type={field.type}
                  placeholder={field.placeholder}
                  {...register(field.name)}
                  className="w-full rounded-xl bg-transparent px-3 py-3.5 text-sm text-slate-800 outline-none"
                />
              </div>

              {error && (
                <p className="mt-1.5 text-xs text-red-500">
                  {error.message}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default PersonalInformation;