import { NavLink } from "react-router";
import { FaHome } from "react-icons/fa";
import { IoTimer } from "react-icons/io5";
import { FaCalculator } from "react-icons/fa";
import { LuMessageSquareText } from "react-icons/lu";
import { FaClipboardList } from "react-icons/fa";
import { FaUserCircle } from "react-icons/fa";
import { RiSortNumberAsc } from "react-icons/ri";
import { useContext } from "react";
import { ThemeContext } from "./mode/ThemeContext";
import { IoInvertMode } from "react-icons/io5";
import { FaSquarePlus } from "react-icons/fa6";
import { AiFillEyeInvisible } from "react-icons/ai";

export default function Header() {
  const { toggleTheme } = useContext(ThemeContext);

  return (
    <header>
      <nav>
        <NavLink className="nav-link" to="/">
          <FaHome />
        </NavLink>
        <NavLink className="nav-link" to="/number">
          <RiSortNumberAsc />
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
        <NavLink className="nav-link" to="/count-reducer">
          <FaSquarePlus />
        </NavLink>
        <NavLink className="nav-link" to="/show-hide">
          <AiFillEyeInvisible />
        </NavLink>

        <button
          className="nav-link nav-btn"
          type="button"
          onClick={toggleTheme}
          aria-label="change mode"
        >
          <IoInvertMode />
        </button>
      </nav>
    </header>
  );
}
