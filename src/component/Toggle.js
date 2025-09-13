const plan = [
  {
    img: 'images/icon-arcade.svg',
    title: 'Arcade',
    priceMon: '$9/mo',
    priceYear: '$90/mo'
  },
  {
    img: 'images/icon-advanced.svg',
    title: 'Advanced',
    priceMon: '$12/mo',
    priceYear: '$120/mo'
  },
  {
    img: 'images/icon-pro.svg',
    title: 'Pro',
    priceMon: '$15/mo',
    priceYear: '$150/mo'
  }
];

function Toggle({ dispatch, duration, planIndex }) {
  return (
    <>
      <div className="plans">
        {plan.map((p, i) => {
          return (
            <div
              onClick={() =>
                dispatch({
                  type: 'changePlan',
                  planIndex: i,
                  planTitle: plan[i].title
                })
              }
              key={i}
              className={i === planIndex ? 'plan active' : 'plan'}
            >
              <img src={p.img} alt="arcade" />
              <p>
                {p.title}{' '}
                <span>{duration === 'Yearly' ? p.priceYear : p.priceMon}</span>{' '}
                {duration === 'Yearly' ? (
                  <span className="yearly">2 months free</span>
                ) : (
                  ''
                )}
              </p>
            </div>
          );
        })}
      </div>
      <form className="switch">
        <label
          id="monthly"
          className={duration === 'Monthly' ? 'labelChecked' : ''}
        >
          Monthly
        </label>
        <div>
          <input
            type="radio"
            name="switch"
            id="monthly"
            checked={duration === 'Monthly' ? true : false}
            onChange={() => {
              dispatch({ type: 'changeDuration', duration: 'Monthly' });
            }}
          />
          <input
            type="radio"
            name="switch"
            id="yearly"
            checked={duration === 'Monthly' ? false : true}
            onChange={() => {
              dispatch({ type: 'changeDuration', duration: 'Yearly' });
            }}
          />
        </div>
        <label
          id="yearly"
          className={duration !== 'Monthly' ? 'labelChecked' : ''}
        >
          Yearly
        </label>
      </form>
    </>
  );
}

export default Toggle;
