import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import axios from "axios";

interface Post {
	id: number;
	title: string;
	body: string;
	userId: number;
}

interface Query {
	pageSize: number;
}

const usePosts = (query: Query) => {
	const FetchPosts = (page: any) =>
		axios
			.get<Post[]>("https://jsonplaceholder.typicode.com/posts", {
				params: {
					_start: (page - 1) * query.pageSize,
					_limit: query.pageSize,
				},
			})
			.then((res) => res.data);

	return useInfiniteQuery<Post[], Error>({
		queryKey: ["posts", query],
		queryFn: ({ pageParam }) => FetchPosts(pageParam),
		staleTime: 1 * 60 * 1000,
		keepPreviousData: true,
		getNextPageParam: (lastPage, allPages) => {
			return lastPage.length > 0 ? allPages.length + 1 : undefined;
		},
	});
};

export default usePosts;
