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
            {s.passes ? <div className="arrow">{s.passes}</div> : null}
          </Fragment>
        ))}
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
