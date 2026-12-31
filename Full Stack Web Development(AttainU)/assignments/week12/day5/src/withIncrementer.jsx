import React from 'react';

const withIncrementer = WrappedComponent => {
  return ({ a = 0, b = 0 }) => {
    return <WrappedComponent a={a + 1} b={b + 1} />;
  };
};

export default withIncrementer;