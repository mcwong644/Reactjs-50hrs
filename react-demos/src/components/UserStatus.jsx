import React from "react";

const UserStatus = (props) => {
  if (props.loggedIn && props.isAdmin) {
    return <h1>Welcome Admin</h1>;
  } else {
    return <h1>Welcome normal user</h1>;
  }
  return <div>UserStatus</div>;
};

export default UserStatus;
