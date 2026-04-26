import React, { useState } from "react";
import InputField from "./InputField";
import ImageUpload from "./ImageUpload";

export default function SkinForm() {
  const [age, setAge] = useState("");
  const [skinType, setSkinType] = useState("");
  const [concerns, setConcerns] = useState<string[]>([]);
  const [image, setImage] = useState<File | null>(null);

  const handleConcernChange = (value: string) => {
    setConcerns((prev) =>
      prev.includes(value)
        ? prev.filter((c) => c !== value)
        : [...prev, value]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    console.log({
      age,
      skinType,
      concerns,
      image,
    });
  };

  return (
    <div className="card">
      <h1 className="title">Skinly</h1>
      <p className="subtitle">Quick skin profile setup</p>

      <form onSubmit={handleSubmit} className="form">
        
        <InputField
          label="Age"
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          placeholder="Enter your age"
        />

        {/* Skin Type */}
        <label className="label">Skin Type</label>
        <select
          className="input"
          value={skinType}
          onChange={(e) => setSkinType(e.target.value)}
        >
          <option value="">Select skin type</option>
          <option value="dry">Dry</option>
          <option value="oily">Oily</option>
          <option value="combination">Combination</option>
          <option value="sensitive">Sensitive</option>
        </select>

        {/* Concerns */}
        <label className="label">Concerns</label>
        <div className="checkboxGroup">
          {["acne", "dark spots", "redness", "blackheads"].map((c) => (
            <label key={c} className="checkboxLabel">
              <input
                type="checkbox"
                checked={concerns.includes(c)}
                onChange={() => handleConcernChange(c)}
              />
              {c}
            </label>
          ))}
        </div>

        <ImageUpload onChange={setImage} />

        <button type="submit" className="button">
          Analyze My Skin
        </button>
      </form>
    </div>
  );
}