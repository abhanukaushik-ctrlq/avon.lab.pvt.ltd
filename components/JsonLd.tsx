type Props = {
  data: object | object[];
};

export default function JsonLd({ data }: Props) {
  return (
    <script
      type="application/ld+json"
      // Schema.org JSON-LD must be raw JSON in the document.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
