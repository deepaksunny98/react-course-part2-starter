import { useReducer } from "react";
import "./App.css";
import LoginContext from "./state-management/context/loginContext";
import TaskContext from "./state-management/context/tasksContext";
import HomePage from "./state-management/HomePage";
import NavBar from "./state-management/NavBar";
import loginReducer from "./state-management/reducers/loginReducer";
import taskReducer from "./state-management/reducers/taskReducer";
import LoginProvider from "./state-management/LoginProvider";
import TaskProvider from "./state-management/TaskProvider";

function App() {
	return (
		<LoginProvider>
			<TaskProvider>
				<NavBar />
				<HomePage />
			</TaskProvider>
		</LoginProvider>
	);
}

export default App;
