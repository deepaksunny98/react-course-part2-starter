import useAuthStore from "./store";

const LoginStatus = () => {
	// const [user, setUser] = useState('');
	// const { user, dispatch } = useAuth();
	const { user, loginUser, logoutUser } = useAuthStore();

	if (user)
		return (
			<>
				<div>
					<span className='mx-2'>{user}</span>
					<a
						// onClick={() => dispatch({ type: "LOGOUT" })}
						onClick={() => logoutUser()}
						href='#'
					>
						Logout
					</a>
				</div>
			</>
		);
	return (
		<div>
			<a
				// onClick={() => dispatch({ type: "LOGIN", user: "Deepak Sunny" })}
				onClick={() => loginUser("Deepak Nagaladinne Karanam")}
				href='#'
			>
				Login
			</a>
		</div>
	);
};

export default LoginStatus;
