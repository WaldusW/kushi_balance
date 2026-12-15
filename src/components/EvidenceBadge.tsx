type Level = 'strong' | 'moderate' | 'weak' | 'unsupported' | 'marginal'

const styles: Record<Level, string> = {
  strong: 'bg-green-100 text-green-800 border-green-300',
  moderate: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  weak: 'bg-orange-100 text-orange-800 border-orange-300',
  unsupported: 'bg-red-100 text-red-800 border-red-300',
  marginal: 'bg-gray-100 text-gray-800 border-gray-300',
}

const labels: Record<Level, string> = {
  strong: 'Сильні докази',
  moderate: 'Помірні докази',
  weak: 'Слабкі докази',
  unsupported: 'Не підтверджено',
  marginal: 'Маргінальна теорія',
}

export function EvidenceBadge({ level }: { level: Level }) {
  return (
    <span
      className={`inline-block px-2 py-0.5 text-xs font-medium border rounded ${styles[level]}`}
      title={labels[level]}
    >
      {labels[level]}
    </span>
  )
}
