import { v } from '@l2beat/validate'

import { type DeepReadonly, defineCollection } from '../defineCollections'

const news = v.object({
  title: v.string(),
  content: v.string(),
  tags: v
    .array(v.union([v.literal('upcoming'), v.literal('governance')]))
    .optional(),
})
export type News = DeepReadonly<v.infer<typeof news>>

const ecosystemUpdate = v.object({
  type: v.literal('ecosystem'),
  ecosystemId: v.string(),
  newProjectsIds: v.array(v.string()).optional(),
  news: v.array(news).check((v) => v.length > 0),
})
export type EcosystemUpdate = DeepReadonly<v.infer<typeof ecosystemUpdate>>

const upcomingProjectUpdate = v.object({
  name: v.string(),
  type: v.literal('upcoming-project'),
  projectId: v.string(),
  news: v.array(news).check((v) => v.length > 0),
})
export type UpcomingProjectUpdate = DeepReadonly<
  v.infer<typeof upcomingProjectUpdate>
>

const monthlyUpdate = v.object({
  title: v.string(),
  description: v.string().optional(),
  startDate: v.unknown().transform((v) => new Date(v as string)),
  endDate: v.unknown().transform((v) => new Date(v as string)),
  publishedOn: v.unknown().transform((v) => new Date(v as string)),
  updates: v.array(v.union([ecosystemUpdate, upcomingProjectUpdate])),
})

export const monthlyUpdatesCollection = defineCollection({
  type: 'data',
  schema: monthlyUpdate,
})
