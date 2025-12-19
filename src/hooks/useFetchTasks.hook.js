import { useQuery } from "@tanstack/react-query";

const fetchTasks = async ({ queryKey }) => {
  const [, { limit = 5, skip = 0 }] = queryKey;

  const url = new URL(`${import.meta.env.VITE_API_URL}/todos`);
  url.searchParams.append("limit", limit);
  url.searchParams.append("skip", skip);

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  const data = await response.json();

  // Merge with local tasks
  const localTasks = JSON.parse(localStorage.getItem('localTasks') || '[]');
  const allTodos = [...data.todos, ...localTasks.map(t => ({
    id: t._id,
    todo: t.title,
    completed: t.status === 'completed',
    userId: 1, // dummy
  }))];

  return { ...data, todos: allTodos };
};

export function useFetchTasks(params = {}) {
  return useQuery({
    queryKey: ["fetchTasks", params],
    queryFn: fetchTasks,
    onSuccess: (response) => {
      console.log("Tasks fetched successfully", response);
    },
    onError: (error) => {
      console.log("Error fetching tasks", error);
    },
  });
}
