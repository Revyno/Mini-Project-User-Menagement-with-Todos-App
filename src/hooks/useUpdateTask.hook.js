import { useMutation, useQueryClient } from "@tanstack/react-query";

const updateTask = async (task) => {
  // Update in local storage since dummyjson doesn't support updating tasks
  const existingTasks = JSON.parse(localStorage.getItem('localTasks') || '[]');
  const index = existingTasks.findIndex(t => t._id === task._id);
  if (index !== -1) {
    existingTasks[index] = task;
    localStorage.setItem('localTasks', JSON.stringify(existingTasks));
  }
  return task;
};

export function useUpdateTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateTask,
    onSuccess: (response) => {
      console.log("Task updated in local storage", response);
      queryClient.invalidateQueries(['fetchTasks']);
    },
    onError: (error) => {
      console.log("Error updating task", error);
    },
  });
}
