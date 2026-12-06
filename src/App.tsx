import { useState } from "react";
import "./App.css";
import TaskForm from "./components/TaskForm";
import type { Tasks } from "./types";
import Analytics from "./components/Analytics";
import RenderList from "./components/RenderList";

function App() {
  const [values, setValues] = useState<Tasks[]>([]);

  return (
    <>
      <div className="flex items-center justify-center flex-col gap-5">
        <TaskForm setValues={setValues} />
        <RenderList values={values} setValues={setValues} />
        <Analytics values={values} />
      </div>
    </>
  );
}

export default App;
