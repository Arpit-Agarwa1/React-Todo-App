import React from "react";
import { CiEdit } from "react-icons/ci";
import { MdOutlineDelete } from "react-icons/md";

export default function List({
  tasks,
  handelDelete,
  handelEdit,
  handelCompletion,
}) {
  return (
    <ul>
      {tasks.map((obj) => {
        return (
          <li
            key={obj.id}
            className={obj.completed === true ? "completed" : ""}
          >
            <input
              type="checkbox"
              onClick={(e) => handelCompletion(e, obj.id)}
            />
            <span>
              {/* {" "} */}
              {obj.task}
              <p>
                <CiEdit
                  onClick={() => {
                    handelEdit(obj.id);
                  }}
                />
              </p>
              <p>
                <MdOutlineDelete
                  onClick={() => {
                    handelDelete(obj.id);
                  }}
                />
              </p>
            </span>
          </li>
        );
      })}
    </ul>
  );
}
