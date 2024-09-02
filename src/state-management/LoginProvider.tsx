import React, { ReactNode, useReducer } from "react";
import LoginContext from "./context/loginContext";
import loginReducer from "./reducers/loginReducer";

interface Props {
	children: ReactNode;
}

const LoginProvider = ({ children }: Props) => {
	const [user, dispatch] = useReducer(loginReducer, "");

	return (
		<LoginContext.Provider value={{ user, dispatch }}>
			{children}
		</LoginContext.Provider>
	);
};

export default LoginProvider;
