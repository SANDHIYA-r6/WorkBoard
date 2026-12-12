import React from "react";
const Navbar = () =>
{
    return(
        <nav className="nav-bar">
            <div className="logo">BugBoard</div>
            <div className="search-bar">
                
                <input 
                 type="text"
                 className="search-input" 
                 placeholder=" 🔍Search" 
                 />

                <button 
                 className="create-btn"
                >
                    create</button>

            </div>
            <div className="nav-spacer"></div>
        </nav>
    )
}

export default Navbar;
