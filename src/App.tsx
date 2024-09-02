import "./App.css";
import HomePage from "./state-management/HomePage";
import { LoginProvider } from "./state-management/auth";
import NavBar from "./state-management/NavBar";
import { TaskProvider } from "./state-management/tasks";
import Counter from "./state-management/counter/Counter";

function App() {
	return (
		<LoginProvider>
			<TaskProvider>
				<Counter />
				<NavBar />
				<HomePage />
			</TaskProvider>
		</LoginProvider>
	);
}

export default App;
