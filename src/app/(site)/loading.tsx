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
