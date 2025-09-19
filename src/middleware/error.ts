import { ZodError } from 'zod'

import type { NextFunction, Request, Response } from 'express'

export function handler(
  err: Error,
  req: Request,
  res: Response,
  /* eslint-disable-next-line @typescript-eslint/no-unused-vars */
  next: NextFunction,
) {
  console.error(err)

  if (err instanceof ZodError) {
    return res.status(400).json({
      message: 'Validation failed',
      errors: err.message,
    })
  }

  return res.status(500).json({
    message: 'An unexpected error occurred',
  })
}

const error = {
  handler,
}

export default error