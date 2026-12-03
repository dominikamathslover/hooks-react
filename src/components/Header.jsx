import { NavLink } from "react-router";
import { FaHome } from "react-icons/fa";
import { IoTimer } from "react-icons/io5";
import { GiNextButton } from "react-icons/gi";
import { FaCalculator } from "react-icons/fa";
import { LuMessageSquareText } from "react-icons/lu";
import { FaClipboardList } from "react-icons/fa";
import { FaUserCircle } from "react-icons/fa";

export default function Header() {
  return (
    <header>
      <nav>
        <NavLink className="nav-link" to="/">
          <FaHome />
        </NavLink>
        <NavLink className="nav-link" to="/setInterval">
          <IoTimer />
        </NavLink>
        <NavLink className="nav-link" to="/to-do-list">
          <FaClipboardList />
        </NavLink>
        <NavLink className="nav-link" to="/calculator">
          <FaCalculator />
        </NavLink>
        <NavLink className="nav-link" to="/greeting">
          <LuMessageSquareText />
        </NavLink>
        <NavLink className="nav-link" to="/log-form">
          <FaUserCircle />
        </NavLink>
        <NavLink className="nav-link" to="/next">
          <GiNextButton />
        </NavLink>
      </nav>
    </header>
  );
}
