"use client"

import { useState } from "react"
import { Mail, Star, Shield, Database, FileText, Users, Link2, ChevronDown, ChevronUp } from "lucide-react"

function AgentCard({ agent, onEmailSent }) {
  const [isExpanded, setIsExpanded] = useState(false)

  const handleEmailClick = () => {
    onEmailSent(`Email sent to ${agent.owner} successfully!`)
    window.location.href = `mailto:${agent.email}?subject=Inquiry about ${agent.name}`
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "Prod":
        return "#10b981"
      case "Test":
        return "#f59e0b"
      case "Dev":
        return "#3b82f6"
      default:
        return "#6b7280"
    }
  }

  const getTypeColor = (type) => {
    return type === "Domain" ? "#8b5cf6" : "#ec4899"
  }

  return (
    <div className="agent-card">
      <div className="card-header">
        <div className="agent-icon">{agent.name.substring(0, 2).toUpperCase()}</div>
        <div className="card-badges">
          <span className="badge" style={{ background: getStatusColor(agent.status) }}>
            {agent.status}
          </span>
          <span className="badge" style={{ background: getTypeColor(agent.type) }}>
            {agent.type}
          </span>
        </div>
      </div>

      <div className="card-body">
        <h3 className="agent-name">{agent.name}</h3>
        <p className="agent-owner">By {agent.owner}</p>

        <p className="agent-description">{agent.description}</p>

        <div className="agent-stats">
          <div className="stat-item">
            <Star size={16} fill="#fbbf24" color="#fbbf24" />
            <span>4.{Math.floor(Math.random() * 9) + 1}</span>
          </div>
          <div className="stat-item">
            <Users size={16} />
            <span>{agent.users} users</span>
          </div>
          {agent.a2aCompatible && (
            <div className="stat-item a2a-badge">
              <Link2 size={16} />
              <span>A2A</span>
            </div>
          )}
        </div>

        <div className="quick-info">
          <div className="info-row">
            <span className="info-label">Platform:</span>
            <span className="info-value">{agent.platform}</span>
          </div>
          <div className="info-row">
            <span className="info-label">Tools:</span>
            <span className="info-value">{agent.tools.join(", ")}</span>
          </div>
        </div>

        {isExpanded && (
          <div className="expanded-details">
            <div className="detail-section">
              <div className="detail-header">
                <Shield size={18} />
                <h4>Security</h4>
              </div>
              <p>{agent.security}</p>
            </div>

            <div className="detail-section">
              <div className="detail-header">
                <Database size={18} />
                <h4>Data</h4>
              </div>
              <p>{agent.data}</p>
            </div>

            <div className="detail-section">
              <div className="detail-header">
                <FileText size={18} />
                <h4>Architecture</h4>
              </div>
              <p>{agent.architectureDeck}</p>
            </div>

            <div className="contact-section">
              <button className="email-button" onClick={handleEmailClick}>
                <Mail size={18} />
                Contact: {agent.email}
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="card-footer">
        <button className="expand-button" onClick={() => setIsExpanded(!isExpanded)}>
          {isExpanded ? (
            <>
              <span>Show Less</span>
              <ChevronUp size={18} />
            </>
          ) : (
            <>
              <span>View Details</span>
              <ChevronDown size={18} />
            </>
          )}
        </button>
      </div>
    </div>
  )
}

export default AgentCard
