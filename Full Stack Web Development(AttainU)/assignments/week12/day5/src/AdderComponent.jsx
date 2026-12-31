import React from 'react';
import withIncrementer from './withIncrementer';

const AdderComponent = ({ a, b }) => {
  return (<div>{a} + {b} = {a + b}</div>
  );
};

export default withIncrementer(AdderComponent);
