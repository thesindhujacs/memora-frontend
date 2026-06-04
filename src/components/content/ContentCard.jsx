// src/components/content/ContentCard.jsx

const TYPE_STYLES = {
  TEXT: { label: 'Text', bg: 'bg-blue-50', text: 'text-blue-700', dot: 'bg-blue-500' },
  IMAGE: { label: 'Image', bg: 'bg-green-50', text: 'text-green-700', dot: 'bg-green-500' },
  NOTE: { label: 'Note', bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-500' },
  PDF: { label: 'PDF', bg: 'bg-red-50', text: 'text-red-700', dot: 'bg-red-500' },
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function truncate(str, len) {
  if (!str) return ''
  return str.length > len ? str.slice(0, len).trimEnd() + '…' : str
}

export default function ContentCard({ item, onClick }) {
  const style = TYPE_STYLES[item.type] || TYPE_STYLES.TEXT
  return (
    <button
      onClick={() => onClick(item)}
      className="w-full text-left bg-white border border-[#e8e5f5] rounded-xl p-4 hover:border-[#c4bdf0] hover:shadow-sm transition-all group"
    >
      {/* Type badge */}
      <div className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-semibold ${style.bg} ${style.text} mb-3`}>
        <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
        {style.label}
      </div>

      {/* Title */}
      <p className="text-[14px] font-semibold text-[#1a1523] leading-snug mb-1.5 group-hover:text-[#5b47e0] transition-colors">
        {item.title}
      </p>

      {/* Preview */}
      <p className="text-[13px] text-[#6b5fa0] leading-relaxed mb-3">
        {truncate(item.preview, 200)}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between">
        {item.url ? (
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-[11px] text-[#9b93c4] hover:text-[#5b47e0] truncate max-w-[60%] transition-colors"
          >
            {new URL(item.url).hostname}
          </a>
        ) : (
          <span className="text-[11px] text-[#c4bdf0]">No source</span>
        )}
        <span className="text-[11px] text-[#b8b3d8]">{formatDate(item.dateSaved)}</span>
      </div>
    </button>
  )
}
