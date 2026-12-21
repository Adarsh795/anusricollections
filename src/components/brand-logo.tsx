export function BrandLogo({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="125 90 1350 320"
      className={`h-auto w-36 max-w-full sm:w-44 ${className}`}
    >
      <use href="/anusri-collections.svg#logo" />
    </svg>
  );
}
