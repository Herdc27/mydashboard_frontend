import { useState } from "react";
import { Home, User } from "reicon-react";

function NavbarDash({ activeTab, onSelectHome, onSelectUser }) {
  const [lDevicesOpen, setLDevicesOpen] = useState();
  const [homeHovered, setHomeHovered] = useState(false);
  const [userHovered, setUserHovered] = useState(false);

  const isHomeActive = activeTab === "home";
  const isUserActive = activeTab === "user";

  return (
    <div className="h-14 w-full bg-zinc-900/50 backdrop-blur-xl border border-white/5 rounded-full p-1.5 shadow-2xl">
      <nav className="h-full flex items-center justify-between">
        <button
          type="button"
          className={`flex-1 flex items-center justify-center h-full rounded-full transition-all duration-500 ${
            isHomeActive 
              ? "bg-zinc-800 text-green-400 shadow-lg shadow-black/50" 
              : "text-green-600 hover:text-green-400"
          }`}
          onMouseEnter={() => setHomeHovered(true)}
          onMouseLeave={() => setHomeHovered(false)}
          onClick={() => onSelectHome && onSelectHome()}
        >
          <Home
            weight={isHomeActive ? "Filled" : "Regular"}
            color={homeHovered || isHomeActive ? "#329a10ff" : "currentColor"}
            className="w-5 h-5 transition-all duration-300 transform active:scale-90"
          />
        </button>

        <button
          type="button"
          className={`flex-1 flex items-center justify-center h-full rounded-full transition-all duration-500 ${
            isUserActive 
              ? "bg-zinc-800 text-green-400 shadow-lg shadow-black/50" 
              : "text-green-600 hover:text-green-400"
          }`}
          onMouseEnter={() => setUserHovered(true)}
          onMouseLeave={() => setUserHovered(false)}
          onClick={() => onSelectUser && onSelectUser()}
        >
          <User
            weight={isUserActive ? "Filled" : "Regular"}
            color={userHovered || isUserActive ? "#329a10ff" : "currentColor"}
            className="w-5 h-5 transition-all duration-300 transform active:scale-90"
          />
        </button>
      </nav>
    </div>
  );
}

export default NavbarDash;
