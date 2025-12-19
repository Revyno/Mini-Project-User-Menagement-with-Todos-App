import { useMutation } from "@tanstack/react-query";

const createUser = async () => {
  // Mock signup since dummyjson doesn't support creating users
  return { message: "User created successfully" };
};

export function useSignup() {
  return useMutation({
    mutationFn: createUser,
    onSuccess: (response) => {
      console.log("User was created successfully", response);
    },
    onError: (error) => {
      console.log("Error creating the user", error);
    },
  });
}
