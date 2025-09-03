type Props = {
  message?: string;
  className?: string;
  defaultClassNames?: boolean;
};

function Error1({ message, className, defaultClassNames=true }: Props) {
  return (
    <>
      <div className={`${className} ${defaultClassNames ? "bg-gray-1 p-10 text-center" : ""}`}>
        {message ? message : "Error Fetching Data!!!"}
      </div>
    </>
  );
}

export default Error1;