const COLUMNS = [
  { title: "Industries", items: ["Chemicals", "Agriculture", "Energy", "Packaging"] },
  { title: "Services", items: ["Price Analysis", "Procurement Intelligence", "Market Research"] },
  { title: "Useful Links", items: ["About Us", "Contact Us", "Careers", "News"] },
  { title: "Solutions", items: ["Price Trends", "Supplier Database", "Cost Models", "Reports"] },
];

export default function Footer() {
  return (
    <footer className="bg-[#141414] text-white px-6 md:px-12 py-14">
      <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h3 className="font-bold">{col.title}</h3>
            <p className="text-gray-400 text-sm mt-4 leading-7">
              {col.items.map((item, i) => (
                <span key={item}>
                  {item}
                  {i < col.items.length - 1 && <br />}
                </span>
              ))}
            </p>
          </div>
        ))}
      </div>
    </footer>
  );
}
