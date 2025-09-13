import BackButton from './BackButton';
import Button from './Button';

function Direction({ dispatch }) {
  return (
    <div className="direction">
      <BackButton
        onClick={() => {
          dispatch({ type: 'start', payload: -1 });
        }}
      >
        Go Back
      </BackButton>
      <Button
        onClick={() => {
          dispatch({ type: 'selectPlan', payload: 1 });
        }}
      >
        Next Step
      </Button>
    </div>
  );
}

export default Direction;
