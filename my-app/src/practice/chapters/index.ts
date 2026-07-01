// 모든 챕터를 한곳에 모아 순서대로 내보냄
import type { Chapter } from './shared'
import { chapterA } from './ChapterA'
import { chapterB } from './ChapterB'
import { chapterC } from './ChapterC'
import { chapterD } from './ChapterD'
import { chapterE } from './ChapterE'
import { chapterF } from './ChapterF'

export type { Chapter, Lesson } from './shared'
export const chapters: Chapter[] = [chapterA, chapterB, chapterC, chapterD, chapterE, chapterF]
