import { useQuery } from "@tanstack/react-query";

const fetchUser = async ({ queryKey }) => {
  const [, { id }] = queryKey;

  const response = await fetch(`${import.meta.env.VITE_API_URL}/users/${id}`, {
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

export function useFetchUser(id) {
  return useQuery({
    queryKey: ["fetchUser", { id }],
    queryFn: fetchUser,
    enabled: !!id,
    onSuccess: (response) => {
      console.log("User fetched successfully", response);
    },
    onError: (error) => {
      console.log("Error fetching user", error);
    },
  });
}
