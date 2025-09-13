import Header from '../component/Header';
import BackButton from '../component/BackButton';
import Button from '../component/Button';

function FinishingUp({ planTitle, duration, dispatch }) {
  return (
    <div className="page">
      <div>
        <Header
          head={'Finishing up '}
          info={'Double-check everything looks OK before confirming.'}
        />

        <div className="summary">
          <div className="subType">
            <div>
              <p>
                {planTitle} ({duration})
              </p>
              <button
                className="change"
                onClick={() => dispatch({ type: 'returnPlan', payload: 1 })}
              >
                Change
              </button>
            </div>
            <p>{duration === 'Yearly' ? '$90/yr' : '$9/mo'}</p>
          </div>

          <div className="calculation">
            <p>
              Online service
              <span>{duration === 'Yearly' ? '$10/yr' : '$1/mo'}</span>
            </p>
            <p>
              Larger storage{' '}
              <span>{duration === 'Yearly' ? '$20/yr' : '$2/mo'}</span>
            </p>
          </div>
        </div>

        <p className="total">
          Total (per month){' '}
          <span>{duration === 'Yearly' ? '$120/yr' : '$12/mo'}</span>
        </p>

        <div className="direction">
          <BackButton
            onClick={() => {
              dispatch({ type: 'pickAddOn', payload: -1 });
            }}
          >
            Go Back
          </BackButton>
          <Button
            onClick={() => {
              dispatch({ type: 'thankYou', payload: 1 });
            }}
          >
            Next Step
          </Button>
        </div>
      </div>
    </div>
  );
}

export default FinishingUp;
