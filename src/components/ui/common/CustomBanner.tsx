import { BreadCrumbProps, ColPropsType } from "@/types";
import { Col } from "../containers/Col";
import Row from "../containers/Row";
import Section from "../containers/Section";
import { BreadCrumb, BreadCrumbs } from "./BreadCrumbs";
import { CSSProperties } from "react";
import { HeadingSkeleton } from "./loader/LoaderV8";

type CustomBannerProps = {
  sectionClassName?: string; // Applies to the <section>
  style?: CSSProperties;
  containerClassName?: string; // Applies to the container div
  defaultPadding?: boolean;
  rowClassName?: string; // Applies to the container div
  leftColClassName?: string; // Applies to the Left div
  rightColClassName?: string; // Applies to the right div
  h1text?: string; // The main heading text
  headClassName?: string; // The main heading class name
  paraText?: string; // The paragraph text
  paraclassName?: string; // The paragraph text
  divText?: string; // The paragraph text
  divClassName?: string; // The paragraph text
  showHeadingSkeleton?: boolean; // Whether to show the heading skeleton
  rightSection?: React.ReactNode; // Optional right section content
  breadcrumbsList?: BreadCrumbProps[]; // Array of breadcrumb items // Array of breadcrumb names
  leftColProps?: ColPropsType;
  rightColProps?: ColPropsType;
  breadcrumbsClassName?: string; // Class name for breadcrumbs
  children?: React.ReactNode; // Optional extra section content
  leftExtra?: React.ReactNode;
  rightExtra?: React.ReactNode;
};

function Banner({
  sectionClassName,
  style,
  containerClassName,
  defaultPadding = true,
  rowClassName,
  leftColClassName,
  rightColClassName,
  h1text,
  headClassName,
  paraText,
  paraclassName,
  divText,
  divClassName,
  showHeadingSkeleton = true,
  rightSection,
  breadcrumbsList,
  breadcrumbsClassName,
  leftColProps,
  rightColProps,
  children,
  leftExtra,
  rightExtra,
}: CustomBannerProps) {
  const hasRight = Boolean(rightSection);

  return (
    <Section
      className={`${sectionClassName ?? "pr-gradient-1 text-white"}`}
      containerClassName={`${defaultPadding && "py-[25px] md:py-[50px]"} ${containerClassName ?? ""}`}
      style={style}
    >
      <Row
        className={`${hasRight ? "justify-between" : "justify-start"} ${
          rowClassName ?? ""
        }`}
      >
        <Col
          className={`space-y-4 ${leftColClassName ?? ""}`}
          {...leftColProps}
        >
          {h1text ? (
            <h1 className={`stn-h1 ${headClassName ?? ""}`}>{h1text}</h1>
          ) : (
            showHeadingSkeleton && (
              <HeadingSkeleton bg="bg-white/10" className="mr-4" />
            )
          )}
          {paraText && (
            <p className={`leading-8 ${paraclassName ?? ""}`}>{paraText}</p>
          )}
          {divText && (
            <div className={`${divClassName ?? ""}`}>{divText}</div>
          )}
          <BreadCrumbs className={`${breadcrumbsClassName ?? ""} capitalize`}>
            {breadcrumbsList &&
              breadcrumbsList.length > 0 &&
              breadcrumbsList.map((item, index) => {
                return (
                  <BreadCrumb
                    key={index}
                    className={`${item.classNames ?? ""}`}
                    name={item.name}
                    href={item.href}
                    isCurrent={item.isCurrent}
                    separator={item.separator}
                  />
                );
              })}
          </BreadCrumbs>
          {leftExtra}
        </Col>

        {hasRight && (
          <Col
            className={`flex justify-end items-start ${
              rightColClassName ?? ""
            }`}
            {...rightColProps}
          >
            {rightSection}
            {rightExtra}
          </Col>
        )}
      </Row>

      {children}
    </Section>
  );
}

export default Banner;
