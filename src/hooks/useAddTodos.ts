import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Todo } from "./useTodos";
import axios from "axios";
import { CACHE_KEY_TODOS } from "../react-query/constant";

interface AddTodoContext {
	previousTodos: Todo[];
}

const useAddTodos = (addTodo: () => void) => {
	const queryClient = useQueryClient();
	return useMutation<Todo, Error, Todo, AddTodoContext>({
		mutationFn: (todo: Todo) =>
			axios
				.post<Todo>("https://jsonplaceholder.typicode.com/todos", todo)
				.then((res) => res.data),

		onMutate: (newTodo: Todo) => {
			const previousTodos =
				queryClient.getQueryData<Todo[]>([CACHE_KEY_TODOS]) || [];

			queryClient.setQueryData<Todo[]>([CACHE_KEY_TODOS], (todos = []) => [
				newTodo,
				...todos,
			]);

			// if (ref.current) ref.current.value = "";
			addTodo();

			return { previousTodos };
		},

		onSuccess: (savedTodo, newTodo) => {
			//  Approach 1: invalidating cache to get updated list
			// queryClient.invalidateQueries({
			// 	queryKey: [CACHE_KEY_TODOS],
			// });

			// Approach 2: updating data in cache
			queryClient.setQueryData<Todo[]>([CACHE_KEY_TODOS], (todos) =>
				todos?.map((todo) => (todo === newTodo ? savedTodo : todo))
			);
		},

		onError: (error, newTodo, context) => {
			if (!context) return;
			queryClient.setQueryData<Todo[]>(
				[CACHE_KEY_TODOS],
				context.previousTodos
			);
		},
	});
};
export default useAddTodos;
