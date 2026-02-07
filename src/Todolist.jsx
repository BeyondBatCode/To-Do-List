import React, { useState } from "react";
import "./Todolist.css";

function Todolist() {
  const [activity, setActivity] = useState("");
  const [listData, setListData] = useState([]);

  function addActivity() {
    if (!activity.trim()) return;
    setListData((prev) => [...prev, activity]);
    setActivity("");
  }

  return (
    <div className="container">
      <div className="header">ToDo-List</div>

      <input
        type="text"
        placeholder="Add Activity"
        value={activity}
        onChange={(e) => setActivity(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && addActivity()}
      />

      <button onClick={addActivity}>Add</button>

      <p className="list-heading">Here Are Your Tasks:</p>

      <div className="list-wrapper">
        {listData.map((data, i) => (
          <div key={i} className="list-data">
            {data}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Todolist;
