'use client';

import { useState } from 'react';
import type { Step } from '../../../lib/recipes';

type RecipeActionsProps = {
  title: string;
  steps: Step[];
};

export default function RecipeActions({ title, steps }: RecipeActionsProps) {
  const [activeStep, setActiveStep] = useState('');
  const [cooking, setCooking] = useState(false);

  function startCooking() {
    const first = steps[0]?.instruction;
    if (!first) {
      return;
    }
    setActiveStep(first);
    setCooking(true);
  }

  if (steps.length === 0) {
    return (
      <div className="recipe-actions">
        <p>No method steps have been added for this recipe yet.</p>
      </div>
    );
  }

  if (cooking) {
    return (
      <div className="cooking" aria-live="polite">
        <p className="cooking-label">Cooking {title}</p>
        <ol className="cooking-steps">
          {steps.map((step) => (
            <li key={step.instruction} className={step.instruction === activeStep ? 'active' : undefined}>
              {step.instruction}
            </li>
          ))}
        </ol>
      </div>
    );
  }

  return (
    <div className="recipe-actions">
      <p>Ready to cook? Follow the method one step at a time.</p>
      <button type="button" className="primary" onClick={startCooking}>
        Start cooking
      </button>
    </div>
  );
}
