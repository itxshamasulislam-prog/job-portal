
import { useEffect, useRef, useState } from "react";
import {
  UploadCloud,
  FileText,
  File,
  X,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_EXTENSIONS = ["pdf", "doc", "docx"];

const ResumeUpload = ({
  resume,
  setValue,
  error,
}) => {
  const inputRef = useRef(null);

  const [isDragging, setIsDragging] = useState(false);
  const [localError, setLocalError] = useState("");

  const getExtension = (fileName) => {
    return fileName.split(".").pop()?.toLowerCase() || "";
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return `${bytes} Bytes`;

    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const validateFile = (file) => {
    if (!file) return false;

    const extension = getExtension(file.name);

    if (!ALLOWED_EXTENSIONS.includes(extension)) {
      setLocalError(
        "Invalid file format. Please upload PDF, DOC or DOCX."
      );
      return false;
    }

    if (file.size > MAX_FILE_SIZE) {
      setLocalError("File size must not exceed 5 MB.");
      return false;
    }

    if (file.size === 0) {
      setLocalError("The selected file is empty.");
      return false;
    }

    setLocalError("");
    return true;
  };

  const handleFile = (file) => {
    if (!file) return;

    if (!validateFile(file)) {
      return;
    }

    setValue("resume", file, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });
  };

  const handleInputChange = (event) => {
    const file = event.target.files?.[0];

    if (file) {
      handleFile(file);
    }

    // Allows selecting the same file again after removing it.
    event.target.value = "";
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);

    const file = event.dataTransfer.files?.[0];

    if (file) {
      handleFile(file);
    }
  };

  const handleRemove = () => {
    setValue("resume", null, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });

    setLocalError("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const [previewUrl, setPreviewUrl] = useState("");

  useEffect(() => {
    if (!resume || getExtension(resume.name) !== "pdf") {
      setPreviewUrl("");
      return;
    }

    const url = URL.createObjectURL(resume);

    setPreviewUrl(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [resume]);

  const displayError = localError || error?.message;

  return (
    <section>
      <div className="mb-7">
        <h2 className="text-xl font-bold text-slate-900">
          Upload Your Resume
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Upload your latest resume so employers can learn more about your
          experience and qualifications.
        </p>
      </div>

      {!resume && (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`rounded-2xl border-2 border-dashed p-8 text-center transition sm:p-12 ${
            isDragging
              ? "border-blue-500 bg-blue-50"
              : "border-slate-300 bg-slate-50 hover:border-blue-400"
          }`}
        >
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
            <UploadCloud size={32} />
          </div>

          <h3 className="text-lg font-semibold text-slate-800">
            Drag and drop your resume here
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Or browse files from your computer
          </p>

          <input
            ref={inputRef}
            type="file"
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            onChange={handleInputChange}
            className="hidden"
            aria-label="Choose your resume file"
          />

          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <UploadCloud size={18} />
            Browse Files
          </button>

          <p className="mt-5 text-xs text-slate-400">
            Supported formats: PDF, DOC, DOCX
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Maximum file size: 5 MB
          </p>
        </div>
      )}

      {resume && (
        <div className="rounded-2xl border border-green-200 bg-green-50/50 p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600">
                <FileText size={25} />
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-800">
                  {resume.name}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {formatFileSize(resume.size)}
                </p>

                <p className="mt-1 text-xs font-medium uppercase text-slate-400">
                  {getExtension(resume.name)} File
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleRemove}
              aria-label="Remove uploaded resume"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-red-500 transition hover:bg-red-50"
            >
              <X size={19} />
            </button>
          </div>

          <div className="mt-5 flex items-center gap-2 border-t border-green-100 pt-4 text-sm font-medium text-green-700">
            <CheckCircle2 size={17} />
             Resume selected successfully          </div>

          {previewUrl && (
            <div className="mt-5">
              <p className="mb-3 text-sm font-semibold text-slate-700">
                PDF Preview
              </p>

              <iframe
                src={previewUrl}
                title="Resume PDF Preview"
                className="h-[450px] w-full rounded-xl border border-slate-200 bg-white"
              />
            </div>
          )}

          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="mt-5 text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            Replace Resume
          </button>

          <input
            ref={inputRef}
            type="file"
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            onChange={handleInputChange}
            className="hidden"
            aria-label="Replace resume file"
          />
        </div>
      )}

      {displayError && (
        <div className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4">
          <AlertCircle
            size={18}
            className="mt-0.5 shrink-0 text-red-500"
          />

          <p className="text-sm text-red-600">
            {displayError}
          </p>
        </div>
      )}

      <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-4">
        <h3 className="text-sm font-semibold text-blue-900">
          Resume upload tips
        </h3>

        <ul className="mt-3 space-y-2 text-sm text-blue-800">
          <li>• Make sure your contact information is up to date.</li>
          <li>• Include your relevant work experience and skills.</li>
          <li>• Use a clear and professional resume format.</li>
          <li>• Check your document before uploading.</li>
        </ul>
      </div>
    </section>
  );
};

export default ResumeUpload;
