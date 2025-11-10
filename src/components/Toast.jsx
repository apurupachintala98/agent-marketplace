"use client"

import { useEffect } from "react"
import { CheckCircle, X } from "lucide-react"

function Toast({ message, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose()
    }, 4000)

    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className="toast">
      <div className="toast-content">
        <CheckCircle size={20} className="toast-icon" />
        <p className="toast-message">{message}</p>
      </div>
      <button className="toast-close" onClick={onClose}>
        <X size={18} />
      </button>
    </div>
  )
}

export default Toast
