export default function BrandWordmark({ name = 'Velozone', light = false, size = 'md' }) {
  const cleanName = (name || 'Velozone').trim()
  const isDefault = cleanName.toLowerCase() === 'velozone'
  const sizeClass =
    size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-lg' : 'text-[22px]'

  return (
    <span
      className={`font-display inline-flex items-baseline leading-none tracking-[-0.045em] select-none ${sizeClass} ${
        light ? 'text-white' : 'text-[#111214]'
      }`}
    >
      {isDefault ? (
        <>
          <span className="font-extrabold">Velo</span>
          <span className="font-semibold">zone</span>
        </>
      ) : (
        <span className="font-extrabold">{cleanName}</span>
      )}
    </span>
  )
}
