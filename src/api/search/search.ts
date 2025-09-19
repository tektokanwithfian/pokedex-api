import { Router } from 'express'

import { GET } from './search-controller.js'

const router: Router = Router()

router.get('/search', GET)

export default router
