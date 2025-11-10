"use client"

import { Search, Grid, Bell, User } from "lucide-react"

function Header({ searchQuery, setSearchQuery }) {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <div className="logo">
            <Grid size={28} />
            <span>Agentic AI Marketplace</span>
          </div>
          <nav className="nav">
            <a href="#" className="nav-link active">
              Explore
            </a>
            <a href="#" className="nav-link">
              AI Agents
            </a>
            {/* <a href="#" className="nav-link">
              Events
            </a>
            <a href="#" className="nav-link">
              About
            </a> */}
            <a href="#" className="nav-link">
              Help
            </a>
          </nav>
        </div>

        <div className="header-right">
          <div className="search-bar">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search agents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="icon-button">
            <Bell size={20} />
          </button>
          {/* <button className="sign-in-button">
            <User size={18} />
            Sign In
          </button> */}
        </div>
      </div>
    </header>
  )
}

export default Header
