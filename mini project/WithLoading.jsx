import React from "react";
import Spinner from "../mini project/Spinner";

const withLoading = (WrappedComponent) => {
  return function WithLoadingComponent({ isLoading, ...props }) {
    if (isLoading) {
      return <Spinner />;
    }

    return <WrappedComponent {...props} />;
  };
};

export default withLoading;