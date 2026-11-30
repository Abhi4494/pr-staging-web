type Props<T> = {
  result: T[];
  className?: string;
  defaultClass?: boolean;
  renderItem: (item: T, index: number) => React.ReactNode;
};
function SearchResults<T>({
  result,
  className,
  defaultClass = true,
  renderItem,
}: Props<T>) {
  return (
    <>
      <div
        className={`p-4 ${defaultClass ? "flex flex-wrap gap-2" : ""} ${
          className ?? ""
        }`}
      >
        {result.map((r: T, index: number) => {
          return renderItem(r, index);
        })}
      </div>
    </>
  );
}

export default SearchResults;
