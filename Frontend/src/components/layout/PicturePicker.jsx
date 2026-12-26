import { useEffect, useState } from "react";

const TYPES = ["image/jpeg", "image/png", "image/webp"];

export default function PicturePicker({ file, onChange, current, error }) {
  const [preview, setPreview] = useState("");
  const [problem, setProblem] = useState("");

  useEffect(() => {
    if (!file) return setPreview("");
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  function choose(e) {
    const chosen = e.target.files[0];
    if (!chosen) return;
    let message = "";
    if (!TYPES.includes(chosen.type)) message = "Choose a JPG, PNG or WebP image";
    else if (chosen.size > 2 * 1024 * 1024) message = "The image must be smaller than 2 MB";
    setProblem(message);
    onChange(message ? null : chosen);
  }

  const shown = preview || current;
  return (
    <div className="picture-picker">
      {shown ? <img src={shown} alt="Chosen profile picture" /> : <span aria-hidden="true">+</span>}
      <div>
        <label className="file-button">
          {shown ? "Change picture" : "Add profile picture"}
          <input type="file" accept={TYPES.join(",")} onChange={choose} />
        </label>
        <small>JPG, PNG or WebP, up to 2 MB</small>
        {(problem || (!file && error)) && <p className="field-error">{problem || error}</p>}
      </div>
    </div>
  );
}
