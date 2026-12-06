import React from "react";
import type { Tasks } from "../types";

interface TaskFormProps {
  setValues: React.Dispatch<React.SetStateAction<Tasks[]>>;
}

const TaskForm: React.FC<TaskFormProps> = ({ setValues }) => {
  const handleSubmit: React.SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const taskValue = formData.get("task");
    const taskPriority = formData.get("priority");

    if (typeof taskValue !== "string" || taskValue.trim() === "") {
      alert("Please add the task");
      return;
    }

    if (taskPriority === "") {
      alert("Please add the Priority of Task");
      return;
    }

    if (
      typeof taskValue === "string" &&
      (taskPriority === "low" ||
        taskPriority === "medium" ||
        taskPriority === "high")
    ) {
      setValues((prev) => [
        ...prev,
        {
          id: Date.now(),
          title: taskValue,
          priority: taskPriority,
          status: false,
        },
      ]);
    }
  };

  return (
    <div className="flex items-center justify-center mt-10">
      <form onSubmit={handleSubmit} className="flex gap-3">
        <input
          type="text"
          name="task"
          placeholder="Enter task"
          className="border"
        />
        <select name="priority" className="border">
          <option value="">select</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button type="submit" className="border">
          Add
        </button>
      </form>
    </div>
  );
};

export default TaskForm;
