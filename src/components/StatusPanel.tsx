import { Loader } from "lucide-react";

type Props = {
  status: string;
};

export default function StatusPanel({ status }: Props) {
  if (!status) return null;

  const lowerStatus = status.toLowerCase();
  const isError = lowerStatus.includes("error") || lowerStatus.includes("failed");
  const isComplete = lowerStatus.includes("complete") || lowerStatus.includes("done") || lowerStatus.includes("downloading");
  const isLoading = !isError && !isComplete;

  return (
    <div className="max-w-md mx-auto mt-6 p-4 bg-gray-50 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3 select-none">
      {isLoading && <Loader className="animate-spin text-blue-500" size={20} />}
      <p className="text-gray-700 font-medium">{status}</p>
    </div>
  );
}
