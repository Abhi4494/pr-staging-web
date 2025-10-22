import { usePressReleaseDetaiProps } from "./PressReleaseDetailContainer";

function ReportDescription() {
  const { Description: description } = usePressReleaseDetaiProps();

  return (
    <>
      <div
        className="space-y-4"
        dangerouslySetInnerHTML={{ __html: description as TrustedHTML }}
      ></div>
    </>
  );
}

export default ReportDescription;
