// backend/src/routes/contactRoutes.js
import { Router } from 'express'
import {
	createContact,
	deleteContact,
	getContact,
	listContacts,
	updateContact,
} from '../controllers/contactController.js' // <-- .js required

const router = Router()

router.get('/', listContacts)
router.get('/:id', getContact)
router.post('/', createContact)
router.put('/:id', updateContact)
router.delete('/:id', deleteContact)

export default router
