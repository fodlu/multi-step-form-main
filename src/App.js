import { useReducer } from 'react';
import Aside from './component/Aside';
import HomePage from './pages/HomePage';
import SelectPlan from './pages/SelectPlan';
import PickAddOn from './pages/PickAddOn';
import FinishingUp from './pages/FinishingUp';
import ThankYou from './pages/ThankYou';

const initialState = {
  index: 0,
  duration: 'Monthly',
  status: 'start',
  planIndex: 0,
  planTitle: 'Arcade'
};

function reducer(state, action) {
  console.log('Action received:', action);
  switch (action.type) {
    case 'start':
      return {
        ...state,
        index: 0,
        status: 'start'
      };
    case 'selectPlan':
      return {
        ...state,
        index: state.index + action.payload,
        status: 'selectPlan'
      };
    case 'changePlan':
      return {
        ...state,
        planIndex: (state.planIndex = action.planIndex),
        planTitle: (state.planTitle = action.planTitle)
      };
    case 'changeDuration':
      return { ...state, duration: (state.duration = action.duration) };
    case 'pickAddOn':
      return {
        ...state,
        index: state.index + action.payload,
        status: 'pickAddOn'
      };
    case 'summary':
      return {
        ...state,
        index: state.index + action.payload,
        status: 'summary'
      };
    case 'returnPlan':
      return {
        ...state,
        index: (state.index = action.payload),
        status: 'selectPlan'
      };
    case 'thankYou':
      return {
        ...state,
        status: 'thankYou'
      };

    default:
      return { ...state };
  }
}

export default function App() {
  const [{ index, status, duration, planIndex, planTitle }, dispatch] =
    useReducer(reducer, initialState);

  return (
    <div className="app">
      <Aside index={index} />
      {status === 'start' && <HomePage dispatch={dispatch} />}
      {status === 'selectPlan' && (
        <SelectPlan
          dispatch={dispatch}
          duration={duration}
          planIndex={planIndex}
        />
      )}
      {status === 'pickAddOn' && (
        <PickAddOn duration={duration} dispatch={dispatch} />
      )}
      {status === 'summary' && (
        <FinishingUp
          duration={duration}
          planTitle={planTitle}
          dispatch={dispatch}
        />
      )}
      {status === 'thankYou' && <ThankYou />}
    </div>
  );
}
