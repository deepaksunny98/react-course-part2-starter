import "./App.css";
import HomePage from "./state-management/HomePage";
import NavBar from "./state-management/NavBar";
import { TaskProvider } from "./state-management/tasks";
import Counter from "./state-management/counter/Counter";
import { RouterProvider } from "react-router-dom";
import router from "./routing/router";

function App() {
	return <RouterProvider router={router} />;
}

export default App;
