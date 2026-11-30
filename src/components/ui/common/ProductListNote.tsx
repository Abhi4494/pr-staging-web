import Link from "next/link";

type Props = {
  classNames?: string;
  pClassNames?: string;
  linkClassNames?: string;
  pText?: string;
};

function ProductListNote({
  classNames,
  pClassNames,
  linkClassNames,
  pText,
}: Props) {
  return (
    <div className={`pb-4 ${classNames ?? ""}`}>
      {pText ? (
        <p className={`${pClassNames ?? ""}`}>
          {pText}
          <Link
            href={"/contact-us"}
            className={`pl-2 text-blue-1 font-bold ${linkClassNames ?? ""}`}
          >
            Contact Us
          </Link>
        </p>
      ) : (
        <p className={`${pClassNames ?? ""}`}>
          Click on a product below to check available reports. In case your
          desired product is not available in the list.
          <Link
            href={"/contact-us"}
            className={`pl-2 text-blue-1 font-bold ${linkClassNames ?? ""}`}
          >
            Contact Us
          </Link>
        </p>
      )}
    </div>
  );
}

export default ProductListNote;
