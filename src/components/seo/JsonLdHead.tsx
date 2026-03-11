type JsonLdHeadProps = {
  data: object | object[];
};

export default function JsonLdHead({ data }: JsonLdHeadProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data),
      }}
    />
  );
}