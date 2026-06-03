import { Container } from "@/components/ui/Section";

function SkeletonCard() {
  return (
    <div className="animate-pulse">
      <div className="aspect-square rounded-md bg-elevated" />
      <div className="mt-4 h-3.5 w-2/3 rounded-xs bg-elevated" />
      <div className="mt-2 h-3 w-1/3 rounded-xs bg-elevated" />
    </div>
  );
}

export default function Loading() {
  return (
    <div className="pb-24 pt-12 md:pt-16">
      <Container>
        <div className="animate-pulse">
          <div className="h-3 w-24 rounded-xs bg-elevated" />
          <div className="mt-5 h-9 w-3/4 max-w-xl rounded-sm bg-elevated" />
          <div className="mt-4 h-4 w-1/2 max-w-md rounded-xs bg-elevated" />
        </div>
        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </Container>
    </div>
  );
}
