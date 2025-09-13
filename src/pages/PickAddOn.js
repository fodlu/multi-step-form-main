// import Direction from '../component/Direction';
import BackButton from '../component/BackButton';
import Button from '../component/Button';
import Header from '../component/Header';
import PlanAddsOn from '../component/PlanAddsOn';

function PickAddOn({ duration, dispatch }) {
  return (
    <div className="page">
      <Header
        head={'Pick add-ons '}
        info={'Add-ons help enhance your gaming experience.'}
      />

      <PlanAddsOn duration={duration} />

      {/* <Direction handleNext={handleNext} handleBack={handleBack} /> */}

      <div className="direction">
        <BackButton
          onClick={() => {
            dispatch({ type: 'selectPlan', payload: -1 });
          }}
        >
          Go Back
        </BackButton>
        <Button
          onClick={() => {
            dispatch({ type: 'summary', payload: 1 });
          }}
        >
          Next Step
        </Button>
      </div>
    </div>
  );
}

export default PickAddOn;
