"use client";

import { useEffect } from "react";
import { Container } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container>
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-5 text-center">
        <p className="text-5xl font-extrabold text-line-strong">Oops</p>
        <h1 className="text-2xl font-bold">Something went wrong</h1>
        <p className="max-w-sm text-muted">
          An unexpected error occurred while loading this page. Please try again
          - if it keeps happening, get in touch and we will help.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button onClick={reset} size="lg">
            Try again
          </Button>
          <Button href="/" variant="secondary" size="lg">
            Back to home
          </Button>
        </div>
      </div>
    </Container>
  );
}
