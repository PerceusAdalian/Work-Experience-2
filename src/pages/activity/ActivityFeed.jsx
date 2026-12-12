import React, { useDeferredValue, useMemo, useState } from 'react'
import EventRow from './EventRow'
import EmptyState from '../../components/EmptyState'
import { TableSkeleton } from '../../components/Skeleton'

const ActivityList = React.memo(function ActivityList({ events, compact, total }) {
  if (events.length === 0) {
    return <EmptyState title="No matching events" body={`Nothing in the last ${total} events matches your filters.`} />
  }

  return (
    <div className={`feed ${compact ? 'feed--compact' : ''}`}>
      <div className="feed__summary">
        Showing {events.length} of {total}
      </div>
      <ul className="feed__list">
        {events.map((event) => (
          <EventRow key={event.id} event={event} compact={compact} />
        ))}
      </ul>
    </div>
  )
})

export default function ActivityFeed({ events, type, loading, compact, children }) {
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)
  const needle = deferredQuery.trim().toLowerCase()
  
  const filtered = useMemo(
    () =>
      events.filter((event) => {
        if (type !== 'all' && event.type !== type) return false
        if (!needle) return true
        return (
          event.message.toLowerCase().includes(needle) ||
          event.actor.toLowerCase().includes(needle) ||
          event.target.toLowerCase().includes(needle)
        )
      }),
    [events, type, needle]
  )

  return (
    <>
      <div className="filters">
        <input
          type="search"
          className="input input--search"
          placeholder="Search by person, customer or message"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search activity"
        />
        {children}
      </div>

      <div className="card">
        {loading ? (
          <TableSkeleton rows={12} columns={3} />
        ) : (
          <ActivityList events={filtered} compact={compact} total={events.length} />
        )}
      </div>
    </>
  )
}