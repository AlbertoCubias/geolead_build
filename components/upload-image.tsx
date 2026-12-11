"use client";

import { ImagePlus, Upload } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function UploadImage() {
  const router = useRouter();
  const [target, setTarget] = useState("roof");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  function selectFile(nextFile: File | undefined) {
    if (!nextFile || !nextFile.type.startsWith("image/")) return;
    setFile(nextFile);
    const reader = new FileReader();
    reader.onload = () => setPreview(String(reader.result));
    reader.readAsDataURL(nextFile);
  }

  function analyze() {
    if (!file || !preview) return;
    sessionStorage.setItem("geolead_uploaded_image", preview);
    sessionStorage.setItem("geolead_uploaded_name", file.name);
    router.push(`/analysis-result?property=upload&target=${target}`);
  }

  return <section className="mx-auto w-full max-w-[720px] px-6 pb-16"><div className="rounded-xl border border-[#c0c9c2] bg-white p-6"><div className="mb-4 flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-lg bg-[#d0e4d8] text-[#1a2c23]"><ImagePlus size={21} /></span><div><h2 className="font-archivo text-lg font-semibold">Analyze your own image</h2><p className="text-sm text-[#414944]">Upload one residential satellite image to start an analysis.</p></div></div><div className="flex flex-wrap gap-2 pb-4"><button type="button" onClick={() => setTarget("roof")} className={`rounded-md px-4 py-2 text-xs font-bold ${target === "roof" ? "bg-[#013626] text-white" : "border border-[#c0c9c2] text-[#414944]"}`}>Roof</button><button type="button" onClick={() => setTarget("yard")} className={`rounded-md px-4 py-2 text-xs font-bold ${target === "yard" ? "bg-[#013626] text-white" : "border border-[#c0c9c2] text-[#414944]"}`}>Yard</button></div><label className="flex min-h-28 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-[#717974] bg-[#f3f4f1] text-center hover:border-[#013626]"><Upload size={20} className="text-[#013626]" /><span className="text-sm font-bold">{file ? file.name : "Choose a JPG, PNG, or WebP image"}</span><span className="text-xs text-[#414944]">One image, up to 10 MB</span><input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={(event) => selectFile(event.target.files?.[0])} /></label>{preview && <div className="mt-4 flex items-center gap-3"><img src={preview} alt="Selected upload preview" className="h-14 w-20 rounded object-cover" /><button type="button" onClick={analyze} className="inline-flex items-center gap-2 rounded-lg bg-[#013626] px-5 py-3 text-sm font-bold text-white hover:bg-[#1e4d3b]">Analyze image</button></div>}</div></section>;
}
