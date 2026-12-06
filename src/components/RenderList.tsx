import React from "react";
import type { Tasks } from "../types";

interface RenderListProps {
  values: Tasks[];
  setValues: React.Dispatch<React.SetStateAction<Tasks[]>>;
}

type handleCompleteTaskType = (params: {
  checked: boolean;
  id: number;
}) => void;

const RenderList: React.FC<RenderListProps> = ({ values, setValues }) => {
  const handleCompletedTask: handleCompleteTaskType = ({ id, checked }) => {
    setValues((prev) =>
      prev.map((val) => (val.id === id ? { ...val, status: checked } : val)),
    );
  };

  const handleEditTask: (params: number) => void = (id) => {
    const text: string | null = prompt("Edit the title");
    if (text === null || text.trim() == "") return;
    setValues((prev) =>
      prev.map((val) => (val.id === id ? { ...val, title: text } : val)),
    );
  };

  const handleDeleteTask: (params: number) => void = (id) => {
    const isDelete: boolean = confirm("Wants to delete this task!");
    if (isDelete) {
      setValues((prev) => prev.filter((val) => val.id !== id));
    }
  };

  return (
    <div>
      {values.map((value) => (
        <div key={value.id} className="flex items-center justify-between gap-5">
          <input
            type="checkbox"
            checked={value.status}
            onChange={(event) =>
              handleCompletedTask({
                checked: event.target.checked,
                id: value.id,
              })
            }
          />
          <p className={`${value.status ? "line-through" : ""}`}>
            {value.title}
          </p>
          <p>{value.priority}</p>
          <button onClick={() => handleEditTask(value.id)} className="border">
            edit
          </button>
          <button onClick={() => handleDeleteTask(value.id)} className="border">
            delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default RenderList;
