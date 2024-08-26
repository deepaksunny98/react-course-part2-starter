import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CACHE_KEY_TODOS } from "../react-query/constant";
import { Todo } from "../react-query/services/todoService";
import todoService from "../react-query/services/todoService";

interface AddTodoContext {
	previousTodos: Todo[];
}

const useAddTodos = (addTodo: () => void) => {
	const queryClient = useQueryClient();
	return useMutation<Todo, Error, Todo, AddTodoContext>({
		mutationFn: todoService.post,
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
