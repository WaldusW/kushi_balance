import { EvidenceBadge } from './EvidenceBadge'

type Level = 'strong' | 'moderate' | 'weak' | 'unsupported' | 'marginal'

type ClaimCardProps = {
  claim: string
  modernEquivalent: string
  evidence: Level
  source: string
  clinicalRelevance: string
}

export function ClaimCard({
  claim,
  modernEquivalent,
  evidence,
  source,
  clinicalRelevance,
}: ClaimCardProps) {
  return (
    <div className="border rounded-lg p-4 my-4 bg-white shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <p className="font-semibold text-gray-900">{claim}</p>
        <EvidenceBadge level={evidence} />
      </div>
      <div className="mt-3 space-y-2 text-sm">
        <p>
          <span className="font-medium text-gray-700">Сучасний відповідник:</span>{' '}
          {modernEquivalent}
        </p>
        <p>
          <span className="font-medium text-gray-700">Клінічне значення:</span>{' '}
          {clinicalRelevance}
        </p>
        <p className="text-gray-500 text-xs">
          <span className="font-medium">Джерело:</span> {source}
        </p>
      </div>
    </div>
  )
}
