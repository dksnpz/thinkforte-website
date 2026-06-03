import { Container } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container>
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-5 text-center">
        <p className="text-6xl font-extrabold text-line-strong">404</p>
        <h1 className="text-2xl font-bold">This page has not been poured yet</h1>
        <p className="max-w-sm text-muted">
          The page you are looking for does not exist or has moved.
        </p>
        <Button href="/" size="lg">
          Back to home
        </Button>
      </div>
    </Container>
  );
}
