
import { useContext } from "react";
import { JobContext } from "../context/JobContext";

const useJobs = () => {
  const context = useContext(JobContext);

  if (!context) {
    throw new Error(
      "useJobs must be used inside JobProvider"
    );
  }

  return context;
};

export default useJobs;
