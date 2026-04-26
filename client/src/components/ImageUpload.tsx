import React from "react";

type Props = {
  onChange: (file: File | null) => void;
};

export default function ImageUpload({ onChange }: Props) {
  return (
    <>
      <label className="label">Skin Photo (optional)</label>
      <input
        className="input"
        type="file"
        accept="image/*"
        onChange={(e) => onChange(e.target.files?.[0] || null)}
      />
    </>
  );
}