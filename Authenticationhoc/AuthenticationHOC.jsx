import React from "react";

const withAuthentication = (WrappedComponent) => {
  return function AuthenticationComponent(props) {
    // Dummy authentication
    const isAuthenticated = true;

    if (!isAuthenticated) {
      return <h2>Please Login First</h2>;
    }

    return <WrappedComponent {...props} />;
  };
};

export default withAuthentication;