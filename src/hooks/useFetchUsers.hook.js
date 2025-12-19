import { useQuery } from "@tanstack/react-query";

const fetchUsers = async ({ queryKey }) => {
  const [, { limit = 10, skip = 0 }] = queryKey;

  const url = new URL(`${import.meta.env.VITE_API_URL}/users`);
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
  return await response.json();
};

export function useFetchUsers(params = {}) {
  return useQuery({
    queryKey: ["fetchUsers", params],
    queryFn: fetchUsers,
    onSuccess: (response) => {
      console.log("Users fetched successfully", response);
    },
    onError: (error) => {
      console.log("Error fetching users", error);
    },
  });
}
