import { Router } from 'express'

import aggregate from './aggregate/aggregate.js'
import health from './health/health.js'
import search from './search/search.js'
import signedurl from './signedurl/signedurl.js'

const router: Router = Router()

router.use(health)
router.use(aggregate)
router.use(search)
router.use(signedurl)

export default router