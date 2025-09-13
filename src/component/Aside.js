const steps = [
  { step: 1, info: 'YOUR INFO' },
  { step: 2, info: 'SELECT PLAN' },
  { step: 3, info: 'Add-ons' },
  { step: 4, info: 'Summary' }
];

function Aside({ index }) {
  return (
    <div className="aside">
      <ul className="steps">
        {steps.map((step, i) => {
          return (
            <li key={i}>
              <div className={index === i ? 'active bullet' : 'bullet'}>
                <span>{step.step}</span>
              </div>
              <div>
                <span className="step"> STEP {step.step}</span>
                <span className="info">{step.info}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default Aside;
