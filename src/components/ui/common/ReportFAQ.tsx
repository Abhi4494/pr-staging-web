type Props = {
  productName: string;
  className?: string
};

function ReportFAQ({productName, className}: Props) {
  const faqList: { id: number; question: string; answer: string }[] = [
    {
      id: 1,
      question: `What are the key requirements for setting up a ${productName} manufacturing plant?`,
      answer: "coming soon",
    },
    {
      id: 2,
      question: `How is ${productName} manufactured?`,
      answer: "coming soon",
    },
    {
      id: 3,
      question: `What is the process flow involved in producing ${productName}?`,
      answer: "coming soon",
    },
    {
      id: 4,
      question: `What are the raw materials used for manufacturing ${productName}?`,
      answer: "coming soon",
    },
    {
      id: 5,
      question: `What are the construction requirements of a ${productName} manufacturing plant?`,
      answer: "coming soon",
    },
    {
      id: 6,
      question: `What is the land requirement of a ${productName} manufacturing plant?`,
      answer: "coming soon",
    },
    {
      id: 7,
      question: `What are the construction requirements of a ${productName} manufacturing plant?`,
      answer: "coming soon",
    },
    {
      id: 8,
      question: `What are the machinery requirements for producing ${productName}?`,
      answer: "coming soon",
    },
    {
      id: 9,
      question: `What are the raw material requirements for producing ${productName}?`,
      answer: "coming soon",
    },
    {
      id: 10,
      question: `What are the utility requirements for producing ${productName}?`,
      answer: "coming soon",
    },
    {
      id: 11,
      question: `What are the manpower requirements for a ${productName} manufacturing plant?`,
      answer: "coming soon",
    },
    {
      id: 12,
      question: `What are the packaging requirements for ${productName}?`,
      answer: "coming soon",
    },
    {
      id: 13,
      question: `What is the capital cost for setting up a ${productName} manufacturing plant?`,
      answer: "coming soon",
    },
    {
      id: 14,
      question: `What is the working capital requirement for a ${productName} manufacturing plant?`,
      answer: "coming soon",
    },
    {
      id: 15,
      question: `What is the total cost for setting up a ${productName} manufacturing plant?`,
      answer: "coming soon",
    },
    {
      id: 16,
      question: `What will be the income and expenditures for a ${productName} manufacturing plant?`,
      answer: "coming soon",
    },
  ];

  return (
    <>
      <div className={`bg-white py-6 ${className}`}>
        <div className="stn-pad-x space-y-6">
          <h3 className="stn-h3 font-normal! text-purple-1">
            Key Questions Answered in This Report
          </h3>
          <div className="flex flex-col gap-2">
            {faqList.map((faq) => {
              return (
                <div
                  key={faq.id}
                  className="bg-white relative faq-box-shadow border border-gray-4 px-4 py-6 rounded-lg w-full"
                >
                  <div className="absolute h-full rounded-l-lg w-[8px] bg-purple-1 top-0 left-0"></div>
                  <p className="text-black-1">{faq.question}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}

export default ReportFAQ;
