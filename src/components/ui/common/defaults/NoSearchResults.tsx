import { ChevronUp } from "lucide-react";
import Button from "../Button";

type Props = {
  placeholder?: string;
};

function NoSearchResults({
  placeholder = "No Reports found for given criteria.",
}: Props) {
  return (
    <>
      <div className="p-4 flex gap-2">
        <span className="text-black-1">
          {/* No Reports found for given criteria. */}
          {placeholder}
        </span>
        <Button
          className="flex gap-1 w-fit group"
          label={"contact us"}
          labelclassName={"capitalize text-purple-1"}
          Icon={ChevronUp}
          iconClassNames="rotate-90 bg-purple-2 text-white scale-90 transition-transform group-hover:translate-x-3"
        />
      </div>
    </>
  );
}

export default NoSearchResults;
