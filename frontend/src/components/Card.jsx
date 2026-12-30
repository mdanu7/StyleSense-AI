function Card({ title, description, image, action }) {
  return (
    <div className="rounded-xl border border-gray-200 p-4 shadow-sm">
      {image ? (
        <img src={image} alt={title} className="h-40 w-full rounded-lg object-cover" />
      ) : (
        <div className="h-40 rounded-lg bg-gray-200" />
      )}
      <h3 className="mt-3 text-lg font-semibold">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
      {action && <button className="mt-3 text-sm font-medium text-purple-600">{action}</button>}
    </div>
  )
}

export default Card