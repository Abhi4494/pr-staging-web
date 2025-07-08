import { BreadCrumbProps, ColPropsType } from "@/types";
import { Col } from "../containers/Col";
import Row from "../containers/Row";
import Section from "../containers/Section";
import { BreadCrumb, BreadCrumbs } from "./BreadCrumbs";

type CustomBannerProps = {
  sectionClassName?: string; // Applies to the <section>
  containerClassName?: string; // Applies to the container div
  rowClassName?: string; // Applies to the container div
  leftColClassName?: string; // Applies to the Left div
  rightColClassName?: string; // Applies to the right div
  h1text?: string; // The main heading text
  headClassName?: string; // The main heading class name
  paraText?: string; // The paragraph text
  paraclassName?: string; // The paragraph text
  rightSection?: React.ReactNode; // Optional right section content
  breadcrumbsList?: BreadCrumbProps[]; // Array of breadcrumb items // Array of breadcrumb names
  leftColProps?: ColPropsType;
  rightColProps?: ColPropsType;
  breadcrumbsClassName?: string; // Class name for breadcrumbs
  children?: React.ReactNode; // Optional extra section content
};

function Banner({
  sectionClassName,
  containerClassName,
  rowClassName,
  leftColClassName,
  rightColClassName,
  h1text,
  headClassName,
  paraText,
  paraclassName,
  rightSection,
  breadcrumbsList,
  breadcrumbsClassName,
  leftColProps,
  rightColProps,
  children,
}: CustomBannerProps) {
  const hasRight = Boolean(rightSection);

  return (
    <Section
      className={`${sectionClassName ?? ""}`}
      containerClassName={`py-[25px] md:py-[50px] ${containerClassName ?? ""}`}
    >
      <Row
        className={`${hasRight ? "justify-between" : "justify-start"} ${
          rowClassName ?? ""
        }`}
      >
        <Col className={`${leftColClassName ?? ""}`} {...leftColProps}>
          {h1text && (
            <h1 className={`stn-h1 ${headClassName ?? ""}`}>{h1text}</h1>
          )}
          {paraText && (
            <p className={`leading-8 ${paraclassName ?? ""}`}>{paraText}</p>
          )}
          <BreadCrumbs className={`${breadcrumbsClassName ?? ""}`}>
            {breadcrumbsList &&
              breadcrumbsList.length > 0 &&
              breadcrumbsList.map((item, index) => {
                return (
                  <BreadCrumb
                    key={index}
                    className={`text-white ${item.classNames ?? ""}`}
                    name={item.name}
                    href={item.href}
                    isCurrent={item.isCurrent}
                    separator={item.separator}
                  />
                );
              })}
          </BreadCrumbs>
        </Col>

        {hasRight && (
          <Col
            className={`flex justify-end items-start ${
              rightColClassName ?? ""
            }`}
            {...rightColProps}
          >
            {rightSection}
          </Col>
        )}
      </Row>

      {children && <div className="">{children}</div>}
    </Section>
  );
}

export default Banner;

//   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left text-white max-w-3xl my-4 md:my-8">
//     {["Reports", "Customers", "Industries"].map((item, index) => (
//       <div
//         key={index}
//         className="bg-black/40 backdrop-blur-sm p-6 flex flex-col justify-center min-h-[138px]"
//       >
//         <Counter
//           target={index === 0 ? 3133 : index === 1 ? 1000 : 79}
//           duration={4000}
//           content="+"
//           className="text-[30px] md:text-[38px] lg:text-[43px] font-normal"
//         />
//         <p className="text-md mt-1 opacity-60">{item}</p>
//       </div>
//     ))}
//   </div>
