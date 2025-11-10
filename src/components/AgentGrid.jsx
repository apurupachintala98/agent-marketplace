"use client"

import { useState } from "react"
import AgentCard from "./AgentCard"

function AgentGrid({ agents, onEmailSent }) {
  const [showAll, setShowAll] = useState(false)
  const INITIAL_DISPLAY_COUNT = 4

  const displayedAgents = showAll ? agents : agents.slice(0, INITIAL_DISPLAY_COUNT)
  const hasMoreAgents = agents.length > INITIAL_DISPLAY_COUNT

  return (
    <div className="agent-grid-container">
      <div className="results-header">
        <h2>Available Agents</h2>
        <span className="results-count">{agents.length} agents found</span>
      </div>

      {agents.length === 0 ? (
        <div className="no-results">
          <p>No agents found matching your criteria</p>
        </div>
      ) : (
        <>
          <div className="agent-grid">
            {displayedAgents.map((agent) => (
              <AgentCard key={agent.id} agent={agent} onEmailSent={onEmailSent} />
            ))}
          </div>

          {hasMoreAgents && (
            <div className="see-more-container">
              <button className="see-more-btn" onClick={() => setShowAll(!showAll)}>
                {showAll ? (
                  <>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M15 12.5L10 7.5L5 12.5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    See Less
                  </>
                ) : (
                  <>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M5 7.5L10 12.5L15 7.5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    See More ({agents.length - INITIAL_DISPLAY_COUNT} more)
                  </>
                )}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default AgentGrid
