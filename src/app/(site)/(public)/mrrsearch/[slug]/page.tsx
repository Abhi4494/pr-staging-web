import MCRSearchReportsPage from "@/components/ui/sections/mcr-reports-search/MCRReportsSearchPage";

async function MCRReportsSearch({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {

  const { slug } = await params;

  return (
    <>
      <MCRSearchReportsPage slug={slug} />
    </>
  );
}

export default MCRReportsSearch;
