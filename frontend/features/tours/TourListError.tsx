import { ErrorMessage } from "@/components/ErrorMessage";

interface TourListErrorProps {
  message: string;
  onRetry: () => void;
}

export function TourListError({ message, onRetry }: TourListErrorProps) {
  return (
    <div className="py-4">
      <ErrorMessage message={message} onRetry={onRetry} />
    </div>
  );
}
