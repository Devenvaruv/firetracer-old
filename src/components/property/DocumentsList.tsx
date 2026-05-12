import type { DocumentRecord } from '../../types'
import { EmptyState } from '../ui/EmptyState'
import { DocumentCard } from './DocumentCard'

type DocumentsListProps = {
  documents: DocumentRecord[]
  onView: (document: DocumentRecord) => void
}

export function DocumentsList({ documents, onView }: DocumentsListProps) {
  if (documents.length === 0) {
    return (
      <EmptyState
        title="No documents attached"
        description="Inspection reports, repair evidence, and insurer requests will appear here."
      />
    )
  }

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      {documents.map((document) => (
        <DocumentCard key={document.id} document={document} onView={onView} />
      ))}
    </div>
  )
}
