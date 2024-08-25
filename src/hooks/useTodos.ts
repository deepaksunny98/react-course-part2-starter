import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { CACHE_KEY_TODOS } from "../react-query/constant";
import apiCall from "../react-query/services/apiClient";
import APIClient from "../react-query/services/apiClient";

export interface Todo {
	id: number;
	title: string;
	userId: number;
	completed: boolean;
}

const useTodos = () => {
	const fetchTodos = new APIClient<Todo>("/todos");

	return useQuery<Todo[], Error>({
		queryKey: [CACHE_KEY_TODOS],
		queryFn: fetchTodos.getAll,
		staleTime: 10 * 1000,
	});
};

export default useTodos;
