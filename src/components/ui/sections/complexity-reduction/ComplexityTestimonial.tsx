"use client";

import { fetchTestimonials } from "@/lib/common/api";
import React from "react";
import { TestimonialApiData } from "../homepage/TestimonialCarousel";
import StaticTestimonial from "../../common/testimonials/StaticTestimonials";

type Props = {
  className?: string;
  containerClassName?: string;
};

// const testimonials = [
//   {
//     name: "Procurement Lead",
//     role: "FMCG Company",
//     image: "/testimonial-logo-1.webp",
//     date: "15 January 2025",
//     message:
//     "The Complexity Tool helped us uncover inefficiencies we didn't even know existed. By rationalizing SKUs and simplifying our material base, we were able to cut sourcing costs by over 10% and streamline supplier negotiations significantly. It's now an essential part of our procurement strategies."
//   },
//   {
//     name: "James Smith",
//     role: "CTO",
//     image: "/testimonial-logo-1.webp",
//     date: "22 February 2025",
//     message:
//       "Working with Procurement Resource transformed our approach to data analysis. Their expertise has led to significant efficiency improvements in our operations.",
//   },
//   {
//     name: "Linda Johnson",
//     role: "CMO",
//     image: "/testimonial-logo-1.webp",
//     date: "30 March 2025",
//     message:
//       "The support from Procurement Resource has been exceptional. Their tailored solutions fit perfectly with our marketing strategies, driving measurable results.",
//   },
//   {
//     name: "Michael Brown",
//     role: "COO",
//     image: "/testimonial-logo-1.webp",
//     date: "12 April 2025",
//     message:
//       "Procurement Resource's insights have been a game changer for us. Their team's dedication and attention to detail have greatly enhanced our decision-making process.",
//   },
//   {
//     name: "Maria Gomez",
//     role: "CFO",
//     image: "/testimonial-logo-1.webp",
//     date: "15 January 2025",
//     message:
//       "The insights we received from Procurement Resource have been invaluable. Their team is responsive and knowledgeable, making complex data easily understandable. I highly recommend their services.",
//   },
//   {
//     name: "James Smith",
//     role: "CTO",
//     image: "/testimonial-logo-1.webp",
//     date: "22 February 2025",
//     message:
//       "Working with Procurement Resource transformed our approach to data analysis. Their expertise has led to significant efficiency improvements in our operations.",
//   },
//   {
//     name: "Linda Johnson",
//     role: "CMO",
//     image: "/testimonial-logo-1.webp",
//     date: "30 March 2025",
//     message:
//       "The support from Procurement Resource has been exceptional. Their tailored solutions fit perfectly with our marketing strategies, driving measurable results.",
//   },
//   {
//     name: "Michael Brown",
//     role: "COO",
//     image: "/testimonial-logo-1.webp",
//     date: "12 April 2025",
//     message:
//       "Procurement Resource's insights have been a game changer for us. Their team's dedication and attention to detail have greatly enhanced our decision-making process.",
//   },
//   {
//     name: "Maria Gomez",
//     role: "CFO",
//     image: "/testimonial-logo-1.webp",
//     date: "15 January 2025",
//     message:
//       "The insights we received from Procurement Resource have been invaluable. Their team is responsive and knowledgeable, making complex data easily understandable. I highly recommend their services.",
//   },
//   {
//     name: "James Smith",
//     role: "CTO",
//     image: "/testimonial-logo-1.webp",
//     date: "22 February 2025",
//     message:
//       "Working with Procurement Resource transformed our approach to data analysis. Their expertise has led to significant efficiency improvements in our operations.",
//   },
//   {
//     name: "Linda Johnson",
//     role: "CMO",
//     image: "/testimonial-logo-1.webp",
//     date: "30 March 2025",
//     message:
//       "The support from Procurement Resource has been exceptional. Their tailored solutions fit perfectly with our marketing strategies, driving measurable results.",
//   },
//   {
//     name: "Michael Brown",
//     role: "COO",
//     image: "/testimonial-logo-1.webp",
//     date: "12 April 2025",
//     message:
//       "Procurement Resource's insights have been a game changer for us. Their team's dedication and attention to detail have greatly enhanced our decision-making process.",
//   },
//   // Add more testimonials as needed
// ];

const ComplexityTestimonial = ({
  className = "",
  containerClassName = "",
}: Props) => {
  const [testimonials, setTestimonials] = React.useState([]);

  React.useEffect(() => {
    fetchTestimonials()
      .then((res) => {
        if (res.statusCode === 200)
          setTestimonials(
            res.data.map((d: TestimonialApiData) => {
              return {
                id: d.index,
                name: d.Name,
                role: d.Designation,
                image: !d.ImageUrl.includes("localhost")
                  ? d.ImageUrl
                  : "/common-profile-img.webp",
                // : "/testimonial-logo-1.webp",
                message: d.Content,
                date: d.CreatedDate,
              };
            }),
          );
        else setTestimonials([]);
      })
      .catch(() => setTestimonials([]));
  }, []);

  if (!testimonials || testimonials.length === 0) return <div></div>;

  const showTestimonials = testimonials && testimonials.length > 0;

  return (
    <>
      {showTestimonials && (
        <StaticTestimonial
          className={className}
          containerClassName={containerClassName}
          testimonials={testimonials}
        />
      )}
    </>
  );
};

export default ComplexityTestimonial;
