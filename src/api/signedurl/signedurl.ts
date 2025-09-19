import { Router } from 'express'

import { POST, PUT } from './signedurl-controller.js'

const router: Router = Router()

router.post('/signedurl', POST)
router.put('/signedurl', PUT)

export default router
