import React from "react";

function Status({ status }) {
  return (
    <h2>
      Status:
      <span className={status === "Online" ? "online" : "offline"}>
        {" "}
        {status}
      </span>
    </h2>
  );
}

export default React.memo(Status);