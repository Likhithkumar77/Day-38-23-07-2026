import React from "react";

const withAuthorization = (WrappedComponent, allowedRoles) => {
  return function AuthorizationComponent(props) {
    // Dummy logged-in user
    const user = {
      name: "Rahul",
      role: "admin",
    };

    if (!allowedRoles.includes(user.role)) {
      return <h2>Access Denied</h2>;
    }

    return <WrappedComponent {...props} />;
  };
};

export default withAuthorization;