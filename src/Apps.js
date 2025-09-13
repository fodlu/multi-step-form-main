import { useReducer, useState } from 'react';
import Aside from './component/Aside';
import HomePage from './pages/HomePage';
// import SelectPlan from './pages/SelectPlan';
// import PickAddOn from './pages/PickAddOn';
// import FinishingUp from './pages/FinishingUp';
// import ThankYou from './pages/ThankYou';

function App() {
  const [index, setIndex] = useState(0);
  const [duration, setDuration] = useState('Monthly');
  const [planType, setPlanType] = useState('Arcade');

  function handleNext() {
    setIndex((n) => (n < 3 ? n + 1 : n));
  }

  function handleBack() {
    setIndex((n) => (n < 1 ? n : n - 1));
  }

  console.log(index);

  return (
    <div className="app">
      <Aside index={index} />
      <HomePage handleNext={handleNext} />
      {/*  (
        <SelectPlan
         handleNext={handleNext}
         handleBack={handleBack}
          duration={duration}
          setDuration={setDuration}
          setPlanType={setPlanType}
          dispatch={dispatch}
        />
      )} */}
      {/* <PickAddOn
        handleNext={handleNext}
        duration={duration}
        handleBack={handleBack}
      />*/}
      {/* <FinishingUp
        duration={duration}
        handleNext={handleNext}
        handleBack={handleBack}
        setIndex={setIndex}
        planType={planType}
      /> */}
      {/* <ThankYou /> */}
    </div>
  );
}

export default App;
