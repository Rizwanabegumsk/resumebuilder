import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {

const navigate = useNavigate();

const { logout } = useAuth();

const handleLogout = () => {

logout();

navigate("/");

};

return (

<div>

    <h2>AI Resume Builder</h2>

    <button onClick={handleLogout}>
    Logout
    </button>

    <hr />

</div>

);

}

export default Navbar;