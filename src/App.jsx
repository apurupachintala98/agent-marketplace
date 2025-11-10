"use client"

import { useState } from "react"
import Header from "./components/Header"
import Sidebar from "./components/Sidebar"
import AgentGrid from "./components/AgentGrid"
import Toast from "./components/Toast"
import { mockAgents } from "./data/mockAgents"

function App() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filters, setFilters] = useState({
    type: "all",
    status: "all",
    platform: "all",
    a2aCompatible: "all",
  })
  const [toastMessage, setToastMessage] = useState(null)

  const filteredAgents = mockAgents.filter((agent) => {
    const matchesSearch =
      agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agent.description.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesType = filters.type === "all" || agent.type === filters.type
    const matchesStatus = filters.status === "all" || agent.status === filters.status
    const matchesPlatform = filters.platform === "all" || agent.platform === filters.platform
    const matchesA2A =
      filters.a2aCompatible === "all" ||
      (filters.a2aCompatible === "yes" && agent.a2aCompatible) ||
      (filters.a2aCompatible === "no" && !agent.a2aCompatible)

    return matchesSearch && matchesType && matchesStatus && matchesPlatform && matchesA2A
  })

  return (
    <div className="app">
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <div className="app-container-new">
        <div className="content-wrapper">
          <Sidebar filters={filters} setFilters={setFilters} />
          <main className="main-content-new">
            <div className="hero-section">
              <h1>Agentic Marketplace</h1>
              <p>Discover and deploy intelligent agents from our growing ecosystem of AI-powered solutions</p>
            </div>
            <AgentGrid agents={filteredAgents} onEmailSent={setToastMessage} />
          </main>
        </div>
      </div>
      {toastMessage && <Toast message={toastMessage} onClose={() => setToastMessage(null)} />}
    </div>
  )
}

export default App
