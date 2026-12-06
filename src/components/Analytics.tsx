import React from "react";
import type { Tasks } from "../types";

interface AnalyticsProps {
  values: Tasks[];
}

const Analytics: React.FC<AnalyticsProps> = ({ values }) => {
  const completed: Tasks[] = values.filter((val) => val.status === true);
  const completedtasks: number = completed.length;
  const totaltasks: number = values.length;
  return (
    <div>
      <p>
        total Tasks: {totaltasks}, completed Tasks: {completedtasks}
      </p>
    </div>
  );
};

export default Analytics;
