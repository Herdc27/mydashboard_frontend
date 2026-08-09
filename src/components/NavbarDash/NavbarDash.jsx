import { useState } from "react";
import { Home, User, FoodTray } from "reicon-react";

function NavbarDash({ activeTab, onSelectHome, onSelectUser, onSelectRecipe }) {
  const [lDevicesOpen, setLDevicesOpen] = useState();
  const [homeHovered, setHomeHovered] = useState(false);
  const [userHovered, setUserHovered] = useState(false);
  const [recipeHovered, setRecipeHovered] = useState(false);

  const isHomeActive = activeTab === "home";
  const isUserActive = activeTab === "user";
  const isRecipeActive = activeTab === "recipe";

  return (
    <div className="h-14 w-full bg-zinc-900/50 backdrop-blur-xl border border-white/5 rounded-full p-1.5 shadow-2xl">
      <nav className="h-full flex items-center justify-between">
        <button
          type="button"
          className={`flex-1 flex items-center justify-center h-full rounded-full transition-start duration-500 ${
            isHomeActive 
              ? "bg-zinc-900 text-green-400 shadow-sm shadow-green-700/40 transitio-all duration-200 shadow-black/50" 
              : "text-green-600 hover:text-green-600 transition-all duration-200"
          }`}
          onMouseEnter={() => setHomeHovered(true)}
          onMouseLeave={() => setHomeHovered(false)}
          onClick={() => onSelectHome && onSelectHome()}
        >
          <Home
            weight={isHomeActive ? "Filled" : "Regular"}
            color={homeHovered || isHomeActive ? "green" : "gray"}
            className={`w-5 h-5 transition-all duration-300 border-text md transform active:scale-90 ${
              isHomeActive
              ? "rounded-md shadow-xl shadow-white/20"
              : "shadow-sm shadow-transparent"
            }`}
          />
        </button>

        <button
          type="button"
          className={`flex-1 flex items-center justify-center h-full rounded-full transition-start duration-500   ${
            isUserActive 
              ? "bg-zinc-900 text-green-400 shadow-sm shadow-green-700/40 transitio-all duration-200 shadow-black/50" 
              : "text-green-600 hover:text-green-600  transition-all duration-200"
          }`}
          onMouseEnter={() => setUserHovered(true)}
          onMouseLeave={() => setUserHovered(false)}
          onClick={() => onSelectUser && onSelectUser()}
        >
          <User
            weight={isUserActive ? "Filled" : "Regular"}
            color={userHovered || isUserActive ? "green" : "gray"}
            className={`w-5 h-5 transition-all duration-300  transform active:scale-90 ${
              isUserActive
              ? "rounded-md shadow-xl shadow-white/20"
              : "shadow-sm "
            }`}
          />
        
        </button>

        <button
          type="button"
          className={`flex-1 flex items-center justify-center h-full rounded-full transition-start duration-500   ${
            isRecipeActive 
              ? "bg-zinc-900 text-green-400 shadow-sm shadow-green-700/40 transitio-all duration-200 shadow-black/50" 
              : "text-green-600 hover:text-green-600  transition-all duration-200"
          }`}
          onMouseEnter={() => setRecipeHovered(true)}
          onMouseLeave={() => setRecipeHovered(false)}
          onClick={() => onSelectRecipe && onSelectRecipe()}
        >
          <FoodTray
            weight={isRecipeActive ? "Filled" : "Regular"}
            color={recipeHovered || isRecipeActive ? "green" : "gray"}
            className={`w-5 h-5 transition-all duration-300  transform active:scale-90 ${
              isRecipeActive
              ? "rounded-md shadow-xl shadow-white/20"
              : "shadow-sm "
            }`}
          />
        </button>

      </nav>
    </div>
  );
}

export default NavbarDash;
