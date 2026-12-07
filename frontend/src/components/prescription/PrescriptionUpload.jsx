import FileUpload from "../common/FileUpload";

export default function PrescriptionUpload({ onUpload }) {
  return (
    <FileUpload
      label="Upload Prescription (PDF or Image)"
      accept=".pdf,image/*"
      hint="Supports PNG, JPG, or PDF up to 10MB"
      onChange={(e) => {
        const file = e.target.files?.[0];
        if (file) onUpload?.(file);
      }}
    />
  );
}
