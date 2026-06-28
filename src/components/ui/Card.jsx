function Card({ children, className = '', ...props }) {
  return (
    <div
      className={`bg-white rounded-2xl border border-atx-border p-6 ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card
