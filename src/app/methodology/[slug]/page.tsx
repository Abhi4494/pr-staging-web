import MethodologyDetailContainer from "@/components/ui/sections/methodology/detail-page/MethodologyDetailContainer";
import { UrlParams } from "@/types";

async function MethodologyDetailPage({ params }: UrlParams) {
  const { slug } = await params;

  return (
    <>
      <MethodologyDetailContainer slug={slug} />
    </>
  );
}

export default MethodologyDetailPage;
