import { createContext, useContext } from 'react'
import type { TopicRecord } from '../../data/topicsData'

export type TopicDataContextValue = {
  topics: TopicRecord[]
  saveTopic: (topic: TopicRecord) => void
  deleteTopic: (topicId: string) => void
}

export const TopicDataContext = createContext<TopicDataContextValue | null>(null)

export function useTopicData() {
  const context = useContext(TopicDataContext)
  if (!context) throw new Error('useTopicData must be used within TopicDataProvider.')
  return context
}
