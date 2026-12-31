import React from 'react';

const withSpinner = (WrappedComponent, dataFetchFunction) => {
  return class extends React.Component {
    state = {
      data: null
    };

    async componentDidMount() {
      const { data } = await dataFetchFunction();
      console.log(data);
      this.setState({ data });
    }

    render() {
      return !this.data ? ( <h1>Loading</h1> ) : ( <WrappedComponent data={this.state.data} />
      );
      }
  };
};

export default withSpinner;