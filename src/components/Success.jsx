import React from 'react'
import { Link } from 'react-router-dom'

export default function Success() {
  return (
    <div className='d-flex align-items-center justify-content-center flex-column success-container mt-5 gap-3'>
      Your Order has been confirmed!
      <Link to={"/"} className="btn btn-warning">
            Continue Shopping...
        </Link>
    </div>
  )
}
