import { useMutation, useQueryClient } from "@tanstack/react-query";

const createTask = async (task) => {
  // Save to local storage since dummyjson doesn't support creating tasks
  const existingTasks = JSON.parse(localStorage.getItem('localTasks') || '[]');
  const newTask = { ...task, _id: Date.now().toString() }; // generate id
  existingTasks.push(newTask);
  localStorage.setItem('localTasks', JSON.stringify(existingTasks));
  return newTask;
};

export function useCreateTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createTask,
    onSuccess: (response) => {
      console.log("Task created in local storage", response);
      queryClient.invalidateQueries(['fetchTasks']);
    },
    onError: (error) => {
      console.log("Error creating task", error);
    },
  });
}
