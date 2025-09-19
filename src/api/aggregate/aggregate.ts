import { Router } from 'express'

import { GET } from './aggregate-controller.js'

const router: Router = Router()

router.get('/aggregate', GET)

export default router
