import { useReducer } from "react";
import "./App.css";
import LoginContext from "./state-management/context/loginContext";
import TaskContext from "./state-management/context/tasksContext";
import HomePage from "./state-management/HomePage";
import NavBar from "./state-management/NavBar";
import loginReducer from "./state-management/reducers/loginReducer";
import taskReducer from "./state-management/reducers/taskReducer";
import LoginProvider from "./state-management/LoginProvider";

function App() {
	const [tasks, taskDispatch] = useReducer(taskReducer, []);
	const [user, authDispatch] = useReducer(loginReducer, "");

	return (
		<LoginProvider>
			<TaskContext.Provider value={{ tasks, dispatch: taskDispatch }}>
				<NavBar />
				<HomePage />
			</TaskContext.Provider>
		</LoginProvider>
	);
}

export default App;
