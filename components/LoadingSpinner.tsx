interface LoadingSpinnerProps {
  message?: string;
}

export function LoadingSpinner({
  message = "로딩 중...",
}: LoadingSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-orange-200 border-t-orange-500" />
      <p className="mt-4 text-zinc-600">{message}</p>
    </div>
  );
}
