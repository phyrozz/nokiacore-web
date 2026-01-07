import { useState, useEffect } from "react";
import UploadForm from "./components/UploadForm";
import StatusPanel from "./components/StatusPanel";
import Footer from "./components/Footer";


const STATUS_MESSAGES: Record<string, string> = {
  PROVISIONING: "Setting up conversion server...",
  PENDING: "Waiting for server capacity...",
  ACTIVATING: "Starting conversion engine...",
  RUNNING: "Converting your video...",
  DEACTIVATING: "Finishing up...",
  STOPPING: "Cleaning up resources...",
  DEPROVISIONING: "Finalizing...",
  STOPPED: "Done",
};

function App() {
  const [status, setStatus] = useState("");
  const [taskArn, setTaskArn] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleStartConversion = async (file: File, quality: string) => {
    setStatus("Getting upload URL...");
    setTaskArn(null);
    setLoading(true);

    try {
      // Request pre-signed URL
      const uploadRes = await fetch(`${import.meta.env.VITE_API_URL}/upload-url`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          size: file.size,
          type: file.type
        })
      });
      const uploadData = await uploadRes.json();
      const { uploadUrl, key, jobId } = uploadData;

      setStatus("Uploading file...");

      // Upload file to S3
      await fetch(uploadUrl, {
        method: "PUT",
        body: file,
      });

      setStatus("Starting conversion...");

      // Call /convert with the uploaded S3 key
      const res = await fetch(`${import.meta.env.VITE_API_URL}/convert`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, quality, jobId }),
      });

      const data = await res.json();
      setTaskArn(data.taskArn);
      setStatus("Conversion started...");

    } catch (err) {
      console.error(err);
      setStatus("Error starting conversion");
      setLoading(false);
    }
  };

  // Polling for task status
  useEffect(() => {
    if (!taskArn) return;

    const interval = setInterval(async () => {
      try {
        const encodedArn = encodeURIComponent(taskArn);
        const res = await fetch(`${import.meta.env.VITE_API_URL}/status/${encodedArn}`);
        const data = await res.json();

        if (data.status === "STOPPED") {
          setStatus("Conversion complete! Downloading...");
          
          // Trigger automatic download
          const link = document.createElement("a");
          link.href = data.downloadUrl; // S3 signed URL returned by backend
          link.download = data.fileName || "converted.3gp";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);

          clearInterval(interval);
          setLoading(false);
        } else {
          const friendlyStatus = STATUS_MESSAGES[data.status] || `Status: ${data.status}`;
          setStatus(friendlyStatus);
        }
      } catch (err) {
        console.error(err);
        setStatus("Error fetching status");
        setLoading(false);
        clearInterval(interval);
      }
    }, 2000); // poll every 2 seconds

    return () => clearInterval(interval);
  }, [taskArn]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex flex-col items-center p-4">
      <UploadForm onStartConversion={handleStartConversion} loading={loading} />
      <StatusPanel status={status} />
      <Footer />
    </div>
  );
}

export default App;
