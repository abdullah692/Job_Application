import React, {useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { GiHamburgerMenu } from "react-icons/gi";
import { useSelector, useDispatch } from "react-redux";
import employeeLogo from "../../assets/images/employee.png"; // adjust path as needed
import { logout } from "../../slices/authSlice";
import { NavLink } from "react-router-dom";
import { IoClose } from "react-icons/io5";


const Navbar = () => {
  const [show, setShow] = useState(false);
  // const { isAuthorized, setIsAuthorized, user } = useContext(Context);

  const { isAuthorized, user } = useSelector((state) => state.auth)
  console.log("user", user);

  const dispatch = useDispatch();
  const navigateTo = useNavigate();



  const handleLogout = () => {
    localStorage.removeItem("token");
    dispatch(logout());
    toast.success("Logged out successfully!");
    navigateTo("/login");
  };
  // ${isAuthorized ? "block" : "hidden"}

  return (
    <nav className="sticky top-0 z-50 bg-[#18191c] shadow-lg">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8">
        <div className="flex h-[80px] items-center justify-between">

          {/* Logo */}
          <NavLink to="/" className="flex items-center">
            <div className="h-[70px] w-[110px]">
              <img
                src={employeeLogo}
                alt="EmployerHub Logo"
                className="h-full w-full object-contain"
              />
            </div>
          </NavLink>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-8">

            {user?.role === "Employer" ? (
              <>
                <li>
                  <NavLink
                    to="/"
                    className={({ isActive }) =>
                      `text-sm font-medium tracking-wide transition ${isActive
                        ? "text-[#818CF8]"
                        : "text-gray-300 hover:text-white"
                      }`
                    }
                  >
                    HOME
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/job/post"
                    className={({ isActive }) =>
                      `text-sm font-medium tracking-wide transition ${isActive
                        ? "text-[#818CF8]"
                        : "text-gray-300 hover:text-white"
                      }`
                    }
                  >
                    POST JOBS
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/myJobs"
                    className={({ isActive }) =>
                      `text-sm font-medium tracking-wide transition ${isActive
                        ? "text-[#818CF8]"
                        : "text-gray-300 hover:text-white"
                      }`
                    }
                  >
                    MY JOBS
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/applications/me"
                    className={({ isActive }) =>
                      `text-sm font-medium tracking-wide transition ${isActive
                        ? "text-[#818CF8]"
                        : "text-gray-300 hover:text-white"
                      }`
                    }
                  >
                    APPLICANTS
                  </NavLink>
                </li>
              </>
            ) : (
              <>
                <li>
                  <NavLink
                    to="/jobs"
                    className={({ isActive }) =>
                      `text-sm font-medium tracking-wide transition ${isActive
                        ? "text-[#818CF8]"
                        : "text-gray-300 hover:text-white"
                      }`
                    }
                  >
                    ALL JOBS
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/applications/me"
                    className={({ isActive }) =>
                      `text-sm font-medium tracking-wide transition ${isActive
                        ? "text-[#818CF8]"
                        : "text-gray-300 hover:text-white"
                      }`
                    }
                  >
                    MY APPLICATIONS
                  </NavLink>
                </li>
              </>
            )}

            {/* Logout */}
            <li>
              <button
                onClick={handleLogout}
                className="ml-2 rounded-md bg-[#1D2084] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#17196b] active:scale-95"
              >
                LOGOUT
              </button>
            </li>
          </ul>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setShow(!show)}
            className="text-3xl text-white transition hover:text-[#818CF8] lg:hidden"
            aria-label={show ? "Close menu" : "Open menu"}
          >
            {show ? <IoClose /> : <GiHamburgerMenu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {show && (
          <div className="border-t border-gray-700 py-5 lg:hidden">
            <ul className="flex flex-col gap-2">

              {user?.role === "Employer" ? (
                <>
                  <li>
                    <NavLink
                      to="/"
                      onClick={() => setShow(false)}
                      className={({ isActive }) =>
                        `block rounded-md px-4 py-3 text-sm font-medium transition ${isActive
                          ? "bg-[#eef0ff] text-[#1D2084]"
                          : "text-gray-200 hover:bg-[#292b30]"
                        }`
                      }
                    >
                      HOME
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      to="/job/post"
                      onClick={() => setShow(false)}
                      className={({ isActive }) =>
                        `block rounded-md px-4 py-3 text-sm font-medium transition ${isActive
                          ? "bg-[#eef0ff] text-[#1D2084]"
                          : "text-gray-200 hover:bg-[#292b30]"
                        }`
                      }
                    >
                      POST JOBS
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      to="/myJobs"
                      onClick={() => setShow(false)}
                      className={({ isActive }) =>
                        `block rounded-md px-4 py-3 text-sm font-medium transition ${isActive
                          ? "bg-[#eef0ff] text-[#1D2084]"
                          : "text-gray-200 hover:bg-[#292b30]"
                        }`
                      }
                    >
                      MY JOBS
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      to="/applications/me"
                      onClick={() => setShow(false)}
                      className={({ isActive }) =>
                        `block rounded-md px-4 py-3 text-sm font-medium transition ${isActive
                          ? "bg-[#eef0ff] text-[#1D2084]"
                          : "text-gray-200 hover:bg-[#292b30]"
                        }`
                      }
                    >
                      APPLICANTS
                    </NavLink>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <NavLink
                      to="/jobs"
                      onClick={() => setShow(false)}
                      className={({ isActive }) =>
                        `block rounded-md px-4 py-3 text-sm font-medium transition ${isActive
                          ? "bg-[#eef0ff] text-[#1D2084]"
                          : "text-gray-200 hover:bg-[#292b30]"
                        }`
                      }
                    >
                      ALL JOBS
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      to="/applications/me"
                      onClick={() => setShow(false)}
                      className={({ isActive }) =>
                        `block rounded-md px-4 py-3 text-sm font-medium transition ${isActive
                          ? "bg-[#eef0ff] text-[#1D2084]"
                          : "text-gray-200 hover:bg-[#292b30]"
                        }`
                      }
                    >
                      MY APPLICATIONS
                    </NavLink>
                  </li>
                </>
              )}

              {/* Mobile Logout */}
              <li className="pt-3">
                <button
                  onClick={handleLogout}
                  className="w-full rounded-md bg-[#1D2084] px-4 py-3 text-left text-sm font-semibold text-white transition hover:bg-[#17196b]"
                >
                  LOGOUT
                </button>
              </li>

            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
