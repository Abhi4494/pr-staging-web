import Image from "next/image";

type Method = {
  name: string;
  src: string;
};

type PaymentCardsProps = {
  methods?: Method[];
};

const paymentMethods = [
  { name: "Mastercard", src: "/mastercard.svg" },
  { name: "Wire", src: "/wire.svg" },
  { name: "VISA", src: "/visa.svg" },
  { name: "Stripe", src: "/stripe.svg" },
];


function PaymentCards({ methods }: PaymentCardsProps) {
  return (
    <>
      {(methods ?? paymentMethods).map((method: Method) => (
        <div
          key={method.name}
          className="p-3 rounded flex justify-center items-center h-[65px] bg-white"
        >
          {method.src ? (
            <Image
              src={method.src}
              width={500}
              height={500}
              alt={method.name}
              className={`w-18 h-full `}
            />
          ) : (
            <span className="text-sm font-medium text-blue-700">
              {method.name}
            </span>
          )}
        </div>
      ))}
    </>
  );
}

export default PaymentCards;
