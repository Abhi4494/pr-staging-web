"use client";

import { fetchClientLogos } from "@/lib/common/api";
import Image from "next/image";
import React from "react";

// const CLIENT_COUNT = 35;

const FALLBACK_LOGO = "/no_image_available.jpg";

export type ClientLogos = {
  ClientID?: string;
  Name?: string;
  Image?: string;
};

const OurClientsPcr = () => {
  // const clients = Array.from({ length: CLIENT_COUNT });

  const [clientLogos, setClientLogos] = React.useState<ClientLogos[]>([]);

  // const response = React.use(fetchClientLogos());

  // console.log(response);

  React.useEffect(() => {
    async function loadClientsLogos() {
      const response = await fetchClientLogos();
      if (response.statusCode === 200) {
        setClientLogos(response.data);
      } else {
        // setClientLogos(
        //   Array.from({ length: CLIENT_COUNT }).map((_, idx) => ({
        //     ClientID: idx.toString(),
        //     Name: "Client Logo",
        //     Image: "/pcr-images/basf.webp",
        //   }))
        // );
        setClientLogos([]);
      }
    }

    loadClientsLogos();
  }, []);

  if (!clientLogos || clientLogos.length === 0) {
    return null
  }
  return (
    <section className="w-full mb-0 pcr-banner text-white py-[25px] md:py-[50px]  px-[25px] md:px-[50px] lg:px-[100px] relative z-1">
      <h2 className="text-xl md:text-2xl stn-h2 text-center font-normal mb-[25px] md:mb-[50px] text-white">
        Our Clients
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 gap-4 max-w-7xl mx-auto mb-[30px] xl:mb-[40px]">
        {clientLogos.map((client, idx) => (
          <div
            key={idx}
            className="bg-white/10 p-6 rounded flex items-center justify-center h-[163px]"
          >
            <Image
              // src="/pcr-images/basf.webp"
              // alt="Client Logo"
              src={client.Image || "/pcr-images/basf.webp"}
              alt={client.Name || "Client Logo"}
              width={500}
              height={500}
              className="object-contain"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = FALLBACK_LOGO;
              }}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurClientsPcr;
