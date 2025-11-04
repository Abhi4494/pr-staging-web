import { Children } from "@/types";

interface Props {
  children: Children;
}

function MethodologyLayout(props: Props) {
  const { children } = props;

  return (
    <>
      {children}
    </>
  );
}

export default MethodologyLayout;
