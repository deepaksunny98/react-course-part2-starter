import { useContext } from "react";
import LoginStatus from "./auth/LoginStatus";
import TaskContext from "./tasks/tasksContext";
import useCounterStore from "./counter/store";

const NavBar = () => {
	// const { tasks } = useContext(TaskContext);
	// const { counter } = useCounterStore(); //this componenet render for every value change in counter store
	const counter = useCounterStore((s) => s.counter); //this componenet render only if counter value change in counter store
	console.log("Nav rendered");

	return (
		<nav className='navbar d-flex justify-content-between'>
			<span className='badge text-bg-secondary'>{counter}</span>
			<LoginStatus />
		</nav>
	);
};

export default NavBar;
