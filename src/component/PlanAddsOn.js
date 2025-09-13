const addsOn = [
  {
    title: 'Online service',
    info: 'Access to multiplayer games',
    priceMonthly: '+$1/mo',
    priceYearly: '+$10/yr',
    check: true
  },
  {
    title: 'Larger storage',
    info: 'Extra 1TB of cloud save',
    priceMonthly: '+$2/mo',
    priceYearly: '+$20/yr',
    check: true
  },
  {
    title: 'Customizable Profile',
    info: 'Custom theme on your profile',
    priceMonthly: '+$2/mo',
    priceYearly: '+$20/yr',
    check: false
  }
];

function PlanAddsOn({ duration }) {
  console.log(duration);
  return (
    <div className="options">
      {addsOn.map((add, i) => {
        return (
          <div className={add.check ? 'option active' : 'option'} key={i}>
            <div>
              <input
                type="checkbox"
                checked={add.check}
                onChange={() => !add.check}
              />
              <p>
                {add.title} <span>{add.info}</span>
              </p>
            </div>
            {duration === 'Yearly' ? (
              <span>{add.priceYearly}</span>
            ) : (
              <span>{add.priceMonthly}</span>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default PlanAddsOn;
