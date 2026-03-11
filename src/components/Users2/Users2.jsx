import React, { use } from "react";

const Users2 = ({ users2Promise }) => {
  const users = use(users2Promise);
  console.log(users);
  return (
    <div>
      <h2>All Users2</h2>
    </div>
  );
};

export default Users2;
