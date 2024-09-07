import React from "react";
import { Navigate, Outlet, useParams } from "react-router-dom";
import UserListPage from "./UserListPage";
import useAuth from "./hooks/useAuth";

const MasterDetail = () => {
	const { user } = useAuth();
	if (!user) return <Navigate to='/login' />;
	return (
		<div className='grid'>
			<UserListPage />
			<Outlet />
		</div>
	);
};

export default MasterDetail;
