import { mutate } from "swr";

type ErrorHandlerProps = {
  error: unknown;
  resetErrorBoundary?: (...args: unknown[]) => void;
};

export function ErrorHandler(props: ErrorHandlerProps) {
  const { error, resetErrorBoundary } = props;

  const handleRetry = async () => {
    try {
      if (typeof error === "object" && error !== null && "swrKey" in error) {
        await mutate(error.swrKey as string, undefined, { revalidate: true });
      }
    } finally {
      resetErrorBoundary?.();
    }
  };

  if (!(error instanceof Error)) return null;

  return (
    <div>
      {error.message}
      <button onClick={handleRetry}>Retry</button>
    </div>
  );
}
