import { useReducer } from "react";
import "./App.css";
import HomePage from "./state-management/HomePage";
import LoginStatus from "./state-management/LoginStatus";
import NavBar from "./state-management/NavBar";
import taskReducer from "./state-management/reducers/taskReducer";
import TaskContext from "./state-management/context/tasksContext";

function App() {
	const [tasks, dispatch] = useReducer(taskReducer, []);

	return (
		<TaskContext.Provider value={{ tasks, dispatch }}>
			<NavBar />
			<HomePage />
		</TaskContext.Provider>
	);
}

export default App;
