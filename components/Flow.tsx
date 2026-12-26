import { Fragment } from "react";

export interface FlowStep {
  title: string;
  text: string;
  /** What passes to the next step. */
  passes?: string;
}

/** A left-to-right diagram as real text. It turns into a column on a phone. */
export function Flow({ steps, caption }: { steps: FlowStep[]; caption: string }) {
  return (
    <figure className="flow-fig">
      <div className="flow">
        {steps.map((s) => (
          <Fragment key={s.title}>
            <div className="box">
              <b>{s.title}</b>
              {s.text}
            </div>
            {s.passes ? <div className="step">{s.passes}</div> : null}
          </Fragment>
        ))}
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

/** The same diagram as a short column in a panel, for a narrow space. */
export function FlowList({
  title,
  steps,
  caption,
  narrow,
}: {
  title: string;
  steps: FlowStep[];
  caption: string;
  /** No wider than a paragraph. */
  narrow?: boolean;
}) {
  return (
    <figure className={narrow ? "panel narrow" : "panel"}>
      <p className="fig-title">{title}</p>
      <ol className="path">
        {steps.map((s) => (
          <li key={s.title}>
            <b>{s.title}</b>
            <span>{s.text}</span>
            {s.passes ? <em>{s.passes}</em> : null}
          </li>
        ))}
      </ol>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
