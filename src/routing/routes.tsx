import { createBrowserRouter } from "react-router-dom";
import HomePage from "./HomePage";
import UserListPage from "./UserListPage";
import ContactPage from "./ContactPage";
import UserDetailPage from "./UserDetailPage";
import Layout from "./Layout";
import MasterDetail from "./MasterDetail";
import ErrorPage from "./ErrorPage";
import LoginPage from "./LoginPage";
import PrivateRoute from "./PrivateRoute";

const router = createBrowserRouter([
	{
		path: "/",
		element: <Layout />,
		errorElement: <ErrorPage />,
		children: [
			{ index: true, element: <HomePage /> },
			{ path: "/login", element: <LoginPage /> },
			{ path: "contact", element: <ContactPage /> },
		],
	},
	{
		element: <PrivateRoute />,
		children: [
			{
				path: "users",
				element: <MasterDetail />,
				children: [{ path: ":id", element: <UserDetailPage /> }],
			},
		],
	},
]);

export default router;
