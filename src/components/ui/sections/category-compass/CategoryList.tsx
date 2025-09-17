type Row = {
  id: number;
  imageUrl: string;
  content: {
    h2text: string;
    paraText: string;
  };
};

type Props = {
  isCommonBtnText: boolean;
  IsContentAlternate: boolean;
  buttonText: string;
  rows: Row[];
};

function CategoryList({
  isCommonBtnText,
  buttonText,
  IsContentAlternate,
  rows,
}: Props) {
  if (false) console.log(isCommonBtnText, buttonText, IsContentAlternate, rows);
  return (
    <>
      <div>dd</div>
    </>
  );
}

export default CategoryList;
