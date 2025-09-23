import MCRSearchReportsPage from "@/components/ui/sections/mcr-reports-search/MCRReportsSearchPage";

async function MCRReportsSearch({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  if (false) console.log(await params);

  const { slug } = await params;

  if (true) console.log(slug, "ddf");

  return (
    <>
      {/* <MCRReportsS/> */}
      <MCRSearchReportsPage slug={slug} />
    </>
  );
}

export default MCRReportsSearch;
