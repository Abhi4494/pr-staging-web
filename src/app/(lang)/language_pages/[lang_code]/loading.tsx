// Loading state for the localized tree — verbatim copy of
// src/app/(site)/loading.tsx, which this tree inherited before the 2026-08-26
// root-layout split moved it out of the (site) group.
import CustomLoader from "@/components/ui/common/loader/LoaderV5";

/**
 * Global loading state - uses CustomLoader for consistent UX
 */
export default function Loading() {
  return (
    <div className="relative h-screen bg-gray-4 flex items-center justify-center">
      <CustomLoader />
    </div>
  );
}
