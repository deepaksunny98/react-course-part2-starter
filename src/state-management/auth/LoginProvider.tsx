import { ReactNode, useReducer } from "react";
import LoginContext from "./loginContext";

interface LoginAction {
	type: "LOGIN";
	user: string;
}
interface LogoutAction {
	type: "LOGOUT";
}

export type AuthAction = LoginAction | LogoutAction;

const loginReducer = (credentials: string, action: AuthAction): string => {
	if (action.type === "LOGIN") return action.user;
	if (action.type === "LOGOUT") return "";
	return credentials;
};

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
