"use client"

import { Filter } from "lucide-react"

function Sidebar({ filters, setFilters }) {
  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <aside className="filter-panel">
      <div className="filter-panel-header">
        <Filter size={20} />
        <h3>Filter</h3>
      </div>

      <div className="filter-section">
        <label className="filter-label">Type</label>
        <select className="filter-select" value={filters.type} onChange={(e) => updateFilter("type", e.target.value)}>
          <option value="all">Select</option>
          <option value="Domain">Domain</option>
          <option value="Ops">Ops</option>
        </select>
      </div>

      <div className="filter-section">
        <label className="filter-label">Status</label>
        <select
          className="filter-select"
          value={filters.status}
          onChange={(e) => updateFilter("status", e.target.value)}
        >
          <option value="all">Select</option>
          <option value="Dev">Development</option>
          <option value="Test">Testing</option>
          <option value="Prod">Production</option>
        </select>
      </div>

      <div className="filter-section">
        <label className="filter-label">Platform</label>
        <select
          className="filter-select"
          value={filters.platform}
          onChange={(e) => updateFilter("platform", e.target.value)}
        >
          <option value="all">Select</option>
          <option value="AWS">AWS</option>
          <option value="Azure">Azure</option>
          <option value="GCP">GCP</option>
          <option value="Multi-Cloud">Multi-Cloud</option>
        </select>
      </div>

      <div className="filter-section">
        <label className="filter-label">A2A Compatible</label>
        <select
          className="filter-select"
          value={filters.a2aCompatible}
          onChange={(e) => updateFilter("a2aCompatible", e.target.value)}
        >
          <option value="all">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </div>

      <button
        className="reset-button"
        onClick={() =>
          setFilters({
            type: "all",
            status: "all",
            platform: "all",
            a2aCompatible: "all",
          })
        }
      >
        Reset Filters
      </button>
    </aside>
  )
}

export default Sidebar
