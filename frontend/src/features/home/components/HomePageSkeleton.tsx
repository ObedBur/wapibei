import { Skeleton } from "@/components/ui/Skeleton";

const ProductCardSkeleton = () => (
  <div className="flex min-w-0 flex-col bg-white dark:bg-neutral-900">
    <Skeleton className="aspect-square w-full rounded-none" />
    <div className="flex flex-1 flex-col gap-3 p-3">
      <div className="space-y-2">
        <Skeleton className="h-4 w-11/12 rounded-sm" />
        <Skeleton className="h-4 w-3/4 rounded-sm" />
      </div>
      <Skeleton className="mt-auto h-3 w-2/3 rounded-sm" />
      <Skeleton className="h-9 w-full rounded-none" />
    </div>
  </div>
);

const ProductSectionSkeleton = () => (
  <section className="mx-auto w-full max-w-7xl px-4 py-6 md:px-6 xl:px-8" aria-hidden="true">
    <div className="mb-4 flex items-end justify-between border-b border-neutral-200 pb-3 dark:border-white/10">
      <div className="space-y-2">
        <Skeleton className="h-5 w-36 rounded-sm" />
        <Skeleton className="h-3 w-48 rounded-sm" />
      </div>
      <Skeleton className="h-4 w-20 rounded-sm" />
    </div>
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {Array.from({ length: 5 }, (_, index) => <ProductCardSkeleton key={index} />)}
    </div>
  </section>
);

export function HomePageSkeleton() {
  return (
    <main
      aria-busy="true"
      aria-label="Chargement de la page d’accueil"
      className="flex min-h-[calc(100vh-116px)] flex-1 flex-col bg-neutral-100/60 pb-0 dark:bg-black"
    >
      <section className="border-b border-neutral-200 bg-white dark:border-white/10 dark:bg-neutral-950" aria-hidden="true">
        <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 py-6 md:px-6 lg:grid-cols-[0.88fr_1.12fr] lg:gap-10 lg:py-7 xl:px-8">
          <div className="space-y-3">
            <Skeleton className="h-3 w-40 rounded-sm" />
            <div className="space-y-2">
              <Skeleton className="h-8 w-11/12 rounded-sm sm:h-10" />
              <Skeleton className="h-8 w-2/3 rounded-sm sm:h-10" />
            </div>
            <div className="space-y-2 pt-1">
              <Skeleton className="h-4 w-full max-w-lg rounded-sm" />
              <Skeleton className="h-4 w-4/5 max-w-md rounded-sm" />
            </div>
            <div className="flex gap-2.5 pt-1">
              <Skeleton className="h-10 w-40 rounded-none" />
              <Skeleton className="h-10 w-24 rounded-none" />
            </div>
          </div>

          <div className="relative grid grid-cols-2 gap-2.5 sm:gap-3">
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className="relative">
                <Skeleton className="aspect-[1.45/1] w-full rounded-[1.25rem] sm:aspect-[1.65/1] sm:rounded-[1.5rem]" />
                <Skeleton
                  className={`absolute top-3 h-3 w-20 rounded-sm ${index % 2 === 0 ? "left-3" : "right-3"}`}
                />
              </div>
            ))}
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 z-10 aspect-[1.45/1] w-[34%] -translate-x-1/2 -translate-y-1/2 rounded-[2.5rem] bg-white dark:bg-neutral-950"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-6 md:px-6 xl:px-8" aria-hidden="true">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Skeleton className="h-5 w-36 rounded-sm" />
            <Skeleton className="h-3 w-6 rounded-sm" />
          </div>
          <Skeleton className="h-8 w-28 rounded-none" />
        </div>
        <div className="flex gap-3 overflow-hidden">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="flex h-[68px] min-w-40 flex-1 items-center gap-3 border border-neutral-200 bg-white p-3 dark:border-white/10 dark:bg-neutral-900">
              <Skeleton className="size-9 shrink-0 rounded-none" />
              <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-3 w-3/4 rounded-sm" />
                <Skeleton className="h-3 w-full rounded-sm" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-6 md:px-6 xl:px-8" aria-hidden="true">
        <div className="mb-4 flex items-center justify-between border-b border-neutral-200 pb-3 dark:border-white/10">
          <div className="space-y-2">
            <Skeleton className="h-5 w-44 rounded-sm" />
            <Skeleton className="h-3 w-72 max-w-[70vw] rounded-sm" />
          </div>
          <Skeleton className="h-4 w-36 rounded-sm" />
        </div>
        <div className="mb-4 flex gap-2 overflow-hidden">
          {Array.from({ length: 4 }, (_, index) => (
            <Skeleton key={index} className="h-9 min-w-36 flex-1 rounded-none" />
          ))}
        </div>
        <div className="grid gap-3 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.65fr)]">
          <div className="space-y-3 bg-white p-4 dark:bg-neutral-900">
            <Skeleton className="aspect-[1.7/1] w-full rounded-none" />
            <Skeleton className="h-3 w-20 rounded-sm" />
            <Skeleton className="h-5 w-4/5 rounded-sm" />
            <Skeleton className="h-4 w-1/2 rounded-sm" />
          </div>
          <div className="space-y-3">
            {Array.from({ length: 3 }, (_, index) => (
              <div key={index} className="flex min-h-20 items-center gap-4 border border-neutral-200 bg-white p-4 dark:border-white/10 dark:bg-neutral-900">
                <div className="min-w-0 flex-1 space-y-2">
                  <Skeleton className="h-4 w-40 max-w-full rounded-sm" />
                  <Skeleton className="h-3 w-3/4 rounded-sm" />
                </div>
                <Skeleton className="h-8 w-16 rounded-sm" />
                <Skeleton className="hidden h-9 w-24 rounded-none sm:block" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProductSectionSkeleton />
      <ProductSectionSkeleton />

      <section className="mx-auto w-full max-w-7xl px-4 py-6 md:px-6 xl:px-8" aria-hidden="true">
        <div className="mb-4 flex items-center justify-between">
          <div className="space-y-2">
            <Skeleton className="h-5 w-40 rounded-sm" />
            <Skeleton className="h-3 w-52 rounded-sm" />
          </div>
          <Skeleton className="h-4 w-32 rounded-sm" />
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="space-y-3 bg-white p-3 dark:bg-neutral-900">
              <Skeleton className="aspect-[2/1] w-full rounded-none" />
              <Skeleton className="h-4 w-2/3 rounded-sm" />
              <Skeleton className="h-3 w-1/2 rounded-sm" />
              <Skeleton className="h-8 w-full rounded-none" />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
