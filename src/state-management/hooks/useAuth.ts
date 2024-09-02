import { useContext } from "react";
import LoginContext from "../context/loginContext";

const useAuth = () => useContext(LoginContext);

export default useAuth;
