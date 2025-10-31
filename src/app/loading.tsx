// import LoaderV2 from "@/components/ui/common/loader/LoaderV2";
import LoaderV3 from "@/components/ui/common/loader/LoaderV3";

export default function Loading() {
  return (
    <div className="relative h-[85vh] bg-gray-4">
      {/* <LoaderV2 /> */}
      <LoaderV3 />
    </div>
  );
}
