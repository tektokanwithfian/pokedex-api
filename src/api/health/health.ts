import { Router } from 'express'

import { GET } from './health-controller.js'

const router: Router = Router()

router.get('/healthz', GET)

export default router
