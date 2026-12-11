"use client";

import { ImagePlus, Loader2, Upload } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export function UploadImage() {
  const router = useRouter();
  const [target, setTarget] = useState("roof");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function selectFile(nextFile: File | undefined) {
    if (!nextFile || !nextFile.type.startsWith("image/")) {
      setError("Please choose an image file.");
      return;
    }
    if (nextFile.size > 10 * 1024 * 1024) {
      setError("Images must be smaller than 10 MB.");
      return;
    }
    setError(null);
    setFile(nextFile);
    const reader = new FileReader();
    reader.onload = () => setPreview(String(reader.result));
    reader.readAsDataURL(nextFile);
  }

  async function analyze() {
    if (!file) return;
    setIsUploading(true);
    setError(null);

    const supabase = createClient();
    const path = `uploads/${crypto.randomUUID()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "-")}`;
    const { error: uploadError } = await supabase.storage
      .from("sat_img")
      .upload(path, file, { cacheControl: "3600", upsert: false, contentType: file.type });

    if (uploadError) {
      setError(uploadError.message);
      setIsUploading(false);
      return;
    }

    const storage = supabase.storage.from("sat_img");
    const { data: publicImage } = storage.getPublicUrl(path);
    const { data: signedImage } = await storage.createSignedUrl(path, 3600);
    const imageUrl = signedImage?.signedUrl ?? publicImage.publicUrl;
    const analysisResponse = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ imageUrl, target }),
    });
    const analysisResult = (await analysisResponse.json()) as { analysis?: string; error?: string };
    if (!analysisResponse.ok || !analysisResult.analysis) {
      setError(analysisResult.error ?? "The image could not be analyzed.");
      setIsUploading(false);
      return;
    }
    sessionStorage.setItem("geolead_uploaded_image", imageUrl);
    sessionStorage.setItem("geolead_uploaded_name", file.name);
    sessionStorage.setItem("geolead_uploaded_path", path);
    sessionStorage.setItem("geolead_analysis", analysisResult.analysis);
    router.push(`/analysis-result?property=upload&target=${target}`);
  }

  return (
    <section className="mx-auto w-full max-w-[720px] px-6 pb-16">
      <div className="rounded-xl border border-[#c0c9c2] bg-white p-6">
        <div className="mb-4 flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#d0e4d8] text-[#1a2c23]"><ImagePlus size={21} /></span>
          <div><h2 className="font-archivo text-lg font-semibold">Analyze your own image</h2><p className="text-sm text-[#414944]">Upload one image for both roof and yard analysis.</p></div>
        </div>
        <div className="flex flex-wrap gap-2 pb-4">
          <button type="button" onClick={() => setTarget("roof")} className={`rounded-md px-4 py-2 text-xs font-bold ${target === "roof" ? "bg-[#013626] text-white" : "border border-[#c0c9c2] text-[#414944]"}`}>Roof</button>
          <button type="button" onClick={() => setTarget("yard")} className={`rounded-md px-4 py-2 text-xs font-bold ${target === "yard" ? "bg-[#013626] text-white" : "border border-[#c0c9c2] text-[#414944]"}`}>Yard</button>
        </div>
        <label className="flex min-h-28 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-[#717974] bg-[#f3f4f1] text-center hover:border-[#013626]">
          <Upload size={20} className="text-[#013626]" />
          <span className="text-sm font-bold">{file ? file.name : "Choose a JPG, PNG, or WebP image"}</span>
          <span className="text-xs text-[#414944]">Stored securely in Supabase Storage · One image, up to 10 MB</span>
          <input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={(event) => selectFile(event.target.files?.[0])} />
        </label>
        {error && <p className="mt-3 text-sm text-[#ba1a1a]">{error}</p>}
        {preview && <div className="mt-4 flex items-center gap-3"><img src={preview} alt="Selected upload preview" className="h-14 w-20 rounded object-cover" /><button type="button" disabled={isUploading} onClick={analyze} className="inline-flex items-center gap-2 rounded-lg bg-[#013626] px-5 py-3 text-sm font-bold text-white hover:bg-[#1e4d3b] disabled:opacity-60">{isUploading ? <><Loader2 size={16} className="animate-spin" /> Uploading...</> : "Analyze image"}</button></div>}
      </div>
    </section>
  );
}
