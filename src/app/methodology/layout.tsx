import MethodologyBanner from "@/components/ui/sections/methodology/MethodologyBanner";
import { Children } from "@/types";

interface Props {
  children: Children;
}

function MethodologyLayout(props: Props) {
  const { children } = props;

  return (
    <>
      <MethodologyBanner />
      {children}
    </>
  );
}

export default MethodologyLayout;
