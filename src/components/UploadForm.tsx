import { useState } from "react";
import { Upload, Play } from "lucide-react";

type Props = {
  onStartConversion: (file: File, quality: string) => void;
  loading: boolean;
};

export default function UploadForm({ onStartConversion, loading }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [quality, setQuality] = useState("cif");

  // Keypad layout with letters like classic Nokia
  const keypad = [
    ["1", "2 ABC", "3 DEF"],
    ["4 GHI", "5 JKL", "6 MNO"],
    ["7 PQRS", "8 TUV", "9 WXYZ"],
    ["*", "0 +", "#"],
  ];

  return (
    <div className="w-[320px] mx-auto mt-10 bg-gray-300 rounded-3xl shadow-xl border-4 border-gray-400 flex flex-col items-center p-4 relative select-none">
      
      {/* Speaker notch */}
      <div className="w-16 h-2 bg-gray-500 rounded-full mt-2"></div>

      {/* Screen */}
      <div className="bg-gray-50 w-full mt-4 rounded-xl p-4 flex flex-col items-center">
        {/* Status bar with battery and signal */}
        <div className="w-full flex items-center justify-between px-2 mb-2">
          <div className="flex items-center gap-2">
            {/* Signal bars */}
            <div className="flex items-end gap-0.5 h-3">
              <div className="w-1 bg-gray-700" style={{ height: '25%' }}></div>
              <div className="w-1 bg-gray-700" style={{ height: '50%' }}></div>
              <div className="w-1 bg-gray-700" style={{ height: '75%' }}></div>
              <div className="w-1 bg-gray-700" style={{ height: '100%' }}></div>
            </div>
            <span className="text-xs text-gray-700 font-mono">NokiaCore</span>
          </div>
          {/* Battery icon */}
          <div className="relative w-6 h-3 border border-gray-700 rounded-sm">
            <div className="absolute right-0 top-0.5 w-0.5 h-2 bg-gray-700 rounded-r-sm"></div>
            <div className="absolute left-0 top-0 bottom-0 w-2/3 bg-gray-700 rounded-sm"></div>
          </div>
        </div>

        <p className="text-sm text-gray-600 text-center mb-4">
          Turn your MP4 videos to low-quality 3GP format like the good ol' keypad phone days.
        </p>

        {/* File Input */}
        <label className="flex items-center justify-center gap-2 p-3 border-2 border-dashed rounded-xl cursor-pointer hover:border-blue-400 transition-colors w-full">
          <Upload size={16} className="text-blue-500 shrink-0" />
          <span className="truncate">{file ? file.name : "Select video"}</span>
          <input
            type="file"
            accept="video/mp4"
            className="hidden"
            disabled={loading}
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          />
        </label>

        {/* Quality select */}
        <select
          value={quality}
          onChange={(e) => setQuality(e.target.value)}
          className="mt-4 w-full p-2 rounded-lg border border-gray-300 focus:ring-1 focus:ring-blue-300 focus:border-blue-400 transition"
        >
          <option value="cif">352x288 3GP</option>
          <option value="qcif">176x144 3GP</option>
        </select>

        {/* Start Conversion Button */}
        <button
          onClick={() => file && onStartConversion(file, quality)}
          disabled={!file || loading}
          className="mt-4 w-full p-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center gap-2 transition cursor-pointer"
        >
          <Play size={16} /> Start
        </button>
      </div>

      {/* Control buttons */}
      <div className="mt-3 flex justify-between items-start w-full px-4 select-none">
        {/* Left soft key + call button */}
        <div className="flex flex-col items-center gap-2 pt-1">
          <button className="bg-gray-500 text-white rounded-md px-6 py-2 text-xs shadow hover:bg-gray-600 transition font-mono">
            ——
          </button>
          <button className="bg-gray-500 rounded-md px-6 py-2 shadow hover:bg-gray-600 transition flex items-center justify-center text-white font-bold">
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-green-300">
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
            </svg>
          </button>
        </div>

        {/* 5-way d-pad */}
        <div className="w-20 h-20 rounded-xl border-12 border-gray-500 bg-gray-300 flex items-center justify-center">
          {/* Directional ring */}
        </div>

        {/* Right soft key + reject call button */}
        <div className="flex flex-col items-center gap-2 pt-1">
          <button className="bg-gray-500 text-white rounded-md px-6 py-2 text-xs shadow hover:bg-gray-600 transition font-mono">
            ——
          </button>
          <button className="bg-gray-500 rounded-md px-6 py-2 shadow hover:bg-gray-600 transition flex items-center justify-center text-white font-bold">
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current transform rotate-135 text-red-300">
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Keypad */}
      <div className="mt-4 mb-4 grid grid-cols-3 gap-2 w-full px-4 select-none">
        {keypad.flat().map((key) => {
          const [number, letters] = key.split(" ");
          return (
            <button
              key={key}
              className="bg-gray-500 text-white rounded-lg py-2 shadow hover:bg-gray-600 transition font-mono flex flex-col items-center justify-start"
            >
              <span className="text-base leading-none">{number}</span>
              {letters && <span className="text-xs leading-none mt-1">{letters}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
