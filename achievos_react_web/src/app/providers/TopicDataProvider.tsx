import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { topicsData, type TopicRecord, type TopicResource } from '../../data/topicsData'
import { TopicDataContext } from './TopicDataContext'

const STORAGE_KEY = 'sim-erp-admin-topics'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isTopicResource(value: unknown): value is TopicResource {
  return isRecord(value)
    && typeof value.id === 'string'
    && typeof value.title === 'string'
    && (value.type === 'Document' || value.type === 'Link' || value.type === 'Text')
    && typeof value.content === 'string'
}

function isTopicRecord(value: unknown): value is TopicRecord {
  return isRecord(value)
    && typeof value.id === 'string'
    && typeof value.name === 'string'
    && typeof value.subjectId === 'string'
    && typeof value.unit === 'string'
    && typeof value.classId === 'string'
    && typeof value.semester === 'number'
    && typeof value.teacherId === 'string'
    && Array.isArray(value.subtopics)
    && value.subtopics.every((subtopic) => typeof subtopic === 'string')
    && typeof value.learningContent === 'string'
    && Array.isArray(value.resources)
    && value.resources.every(isTopicResource)
    && (value.status === 'Published' || value.status === 'Draft')
}

function readTopics() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return topicsData
    const parsed: unknown = JSON.parse(stored)
    if (Array.isArray(parsed) && parsed.every(isTopicRecord)) return parsed
    console.error('Saved topic data is invalid; loading the default topic records.')
  } catch (error) {
    console.error('Unable to load saved topic data.', error)
  }
  return topicsData
}

export function TopicDataProvider({ children }: { children: ReactNode }) {
  const [topics, setTopics] = useState<TopicRecord[]>(readTopics)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(topics))
    } catch (error) {
      console.error('Unable to save topic data.', error)
    }
  }, [topics])

  const saveTopic = useCallback((topic: TopicRecord) => {
    setTopics((current) => {
      const exists = current.some((record) => record.id === topic.id)
      return exists
        ? current.map((record) => record.id === topic.id ? topic : record)
        : [...current, topic]
    })
  }, [])

  const deleteTopic = useCallback((topicId: string) => {
    setTopics((current) => current.filter((topic) => topic.id !== topicId))
  }, [])

  const value = useMemo(() => ({ topics, saveTopic, deleteTopic }), [topics, saveTopic, deleteTopic])
  return <TopicDataContext.Provider value={value}>{children}</TopicDataContext.Provider>
}
