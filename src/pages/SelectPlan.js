import BackButton from '../component/BackButton';
import Button from '../component/Button';
// import Direction from '../component/Direction';
import Header from '../component/Header';
import Toggle from '../component/Toggle';

function SelectPlan({ planIndex, dispatch, duration }) {
  return (
    <div className="page">
      <Header
        head={'Select your plan'}
        info={'You have the option of monthly or yearly billing.'}
      />

      <Toggle dispatch={dispatch} duration={duration} planIndex={planIndex} />

      {/* <Direction dispatch={dispatch} /> */}

      <div className="direction">
        <BackButton
          onClick={() => {
            dispatch({ type: 'start' });
          }}
        >
          Go Back
        </BackButton>
        <Button
          onClick={() => {
            dispatch({ type: 'pickAddOn', payload: 1 });
          }}
        >
          Next Step
        </Button>
      </div>
    </div>
  );
}

export default SelectPlan;
