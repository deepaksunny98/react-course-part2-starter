import { useState } from "react";
import usePosts from "../hooks/usePosts";
import React from "react";

const PostList = () => {
	const pageSize = 10;
	const {
		data: posts,
		error,
		isLoading,
		fetchNextPage,
		isFetchingNextPage,
	} = usePosts({ pageSize });

	if (error) return <p>{error.message}</p>;

	if (isLoading) return <p>Loading...</p>;

	return (
		<>
			<ul className='list-group'>
				{posts.pages.map((post, index) => (
					<React.Fragment>
						{post.map((post) => (
							<li
								key={post.id}
								className='list-group-item'
							>
								{post.title}
							</li>
						))}
					</React.Fragment>
				))}
			</ul>

			<button
				className='btn btn-primary  my-3'
				disabled={isFetchingNextPage}
				onClick={() => fetchNextPage()}
			>
				{isFetchingNextPage ? "Loading..." : "Load More"}
			</button>
		</>
	);
};

export default PostList;
