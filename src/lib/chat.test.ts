import { describe, expect, it } from 'vitest'
import { HORSE_REPLIES, pickReply } from './chat'

describe('pickReply', () => {
  it('vybere hlášku podle náhody', () => {
    expect(pickReply(undefined, () => 0)).toBe(HORSE_REPLIES[0])
    expect(pickReply(undefined, () => 0.999)).toBe(HORSE_REPLIES.at(-1))
  })

  it('nezopakuje stejnou hlášku dvakrát po sobě', () => {
    expect(pickReply(HORSE_REPLIES[0], () => 0)).toBe(HORSE_REPLIES[1])
  })

  it('hlášek je dost a nechybí Íhaha', () => {
    expect(HORSE_REPLIES.length).toBeGreaterThanOrEqual(5)
    expect(HORSE_REPLIES.some((reply) => reply.includes('Íhaha'))).toBe(true)
  })
})
