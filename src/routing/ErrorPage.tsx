import { isRouteErrorResponse, useRouteError } from "react-router-dom";

const ErrorPage = () => {
	const error = useRouteError(); //for logging error

	return (
		<>
			<h1>Oops...</h1>
			<p>{isRouteErrorResponse(error) ? "Route Error" : "Unexpected error"}</p>
		</>
	);
};

export default ErrorPage;
