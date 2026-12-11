import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import type { Request, Response, NextFunction } from 'express'
import { z } from 'zod'
import { AppError, errorHandler, asyncHandler } from '../middleware/errorHandler'

beforeEach(() => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
})

afterEach(() => {
  vi.restoreAllMocks()
})

function createMockResponse() {
  const res: Partial<Response> = {}
  res.status = vi.fn().mockReturnValue(res)
  res.json = vi.fn().mockReturnValue(res)
  return res as Response & { status: ReturnType<typeof vi.fn>; json: ReturnType<typeof vi.fn> }
}

describe('errorHandler middleware', () => {
  it('handles AppError with custom status code and message', () => {
    const err = new AppError('Product not found', 404)
    const res = createMockResponse()

    errorHandler(err, {} as Request, res, vi.fn() as unknown as NextFunction)

    expect(res.status).toHaveBeenCalledWith(404)
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: 'Product not found',
    })
  })

  it('handles ZodError with 400 and field errors', () => {
    const schema = z.object({ email: z.string().email() })
    const parsed = schema.safeParse({ email: 'invalid-email' })
    expect(parsed.success).toBe(false)

    const res = createMockResponse()
    if (!parsed.success) {
      errorHandler(parsed.error, {} as Request, res, vi.fn() as unknown as NextFunction)
    }

    expect(res.status).toHaveBeenCalledWith(400)
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        success: false,
        message: 'Validation failed',
      })
    )
  })

  it('handles JWT errors with 401', () => {
    const err = new Error('jwt malformed')
    err.name = 'JsonWebTokenError'
    const res = createMockResponse()

    errorHandler(err, {} as Request, res, vi.fn() as unknown as NextFunction)

    expect(res.status).toHaveBeenCalledWith(401)
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: 'Invalid token',
    })
  })

  it('asyncHandler forwards rejected promises to next()', async () => {
    const error = new AppError('Async failure', 500)
    const next = vi.fn()
    const wrapped = asyncHandler(async () => {
      throw error
    })

    await wrapped({} as Request, createMockResponse(), next)

    expect(next).toHaveBeenCalledWith(error)
  })
})
