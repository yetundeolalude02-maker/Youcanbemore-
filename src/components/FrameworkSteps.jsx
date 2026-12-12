import React from 'react';

export default function FrameworkSteps({ steps }) {
  return (
    <ol className="framework-steps" role="list">
      {steps.map((step) => (
        <li className="framework-step" key={step.name}>
          <h3 className="framework-step__heading">
            <span className="framework-step__letter" aria-hidden="true">
              {step.letter}
            </span>{' '}
            <span className="framework-step__name">{step.name}</span>
          </h3>
          <p>{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
