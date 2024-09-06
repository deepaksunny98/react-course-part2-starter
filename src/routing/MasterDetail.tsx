import React from "react";
import { Outlet, useParams } from "react-router-dom";
import UserListPage from "./UserListPage";

const MasterDetail = () => {
	return (
		<div className='grid'>
			<UserListPage />
			<Outlet />
		</div>
	);
};

export default MasterDetail;
