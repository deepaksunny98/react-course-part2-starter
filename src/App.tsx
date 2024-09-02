import { useReducer } from "react";
import "./App.css";
import LoginContext from "./state-management/context/loginContext";
import TaskContext from "./state-management/context/tasksContext";
import HomePage from "./state-management/HomePage";
import NavBar from "./state-management/NavBar";
import loginReducer from "./state-management/reducers/loginReducer";
import taskReducer from "./state-management/reducers/taskReducer";

function App() {
	const [tasks, taskDispatch] = useReducer(taskReducer, []);
	const [user, authDispatch] = useReducer(loginReducer, "");

	return (
		<TaskContext.Provider value={{ tasks, dispatch: taskDispatch }}>
			<LoginContext.Provider value={{ user, dispatch: authDispatch }}>
				<NavBar />
				<HomePage />
			</LoginContext.Provider>
		</TaskContext.Provider>
	);
}

export default App;
