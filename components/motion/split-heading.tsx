import { Fragment, type CSSProperties } from "react";

export interface HeadingPart {
  text: string;
  grad?: boolean;
}

// Word-by-word rise for headings. Pure CSS (see .split in globals.css), so
// the words are in the server HTML and visible even before JavaScript runs.
export function SplitHeading({
  parts,
  as: Tag = "h1",
  className,
  style,
}: {
  parts: HeadingPart[];
  as?: "h1" | "h2";
  className?: string;
  style?: CSSProperties;
}) {
  let index = 0;
  return (
    <Tag className={["split", className].filter(Boolean).join(" ")} style={style}>
      {parts.map((part, p) =>
        part.text.split(" ").filter(Boolean).map((word, w) => {
          const i = index++;
          return (
            <Fragment key={`${p}-${w}`}>
              <span className="w">
                <span className={part.grad ? "grad" : undefined} style={{ "--i": i } as CSSProperties}>
                  {word}
                </span>
              </span>{" "}
            </Fragment>
          );
        }),
      )}
    </Tag>
  );
}
