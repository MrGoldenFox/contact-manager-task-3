// backend/src/controllers/contactController.js
import Contact from '../models/Contact.js'

export const listContacts = async (req, res, next) => {
	try {
		const { q } = req.query
		let filter = {}
		if (q && q.trim()) filter = { $text: { $search: q.trim() } }
		const contacts = await Contact.find(filter).sort({ createdAt: -1 })
		res.json(contacts)
	} catch (err) {
		next(err)
	}
}

export const getContact = async (req, res, next) => {
	try {
		const c = await Contact.findById(req.params.id)
		if (!c) return res.status(404).json({ message: 'Not found' })
		res.json(c)
	} catch (err) {
		next(err)
	}
}

export const createContact = async (req, res, next) => {
	try {
		const c = await Contact.create(req.body)
		res.status(201).json(c)
	} catch (err) {
		next(err)
	}
}

export const updateContact = async (req, res, next) => {
	try {
		const c = await Contact.findByIdAndUpdate(req.params.id, req.body, {
			new: true,
			runValidators: true,
		})
		if (!c) return res.status(404).json({ message: 'Not found' })
		res.json(c)
	} catch (err) {
		next(err)
	}
}

export const deleteContact = async (req, res, next) => {
	try {
		const c = await Contact.findByIdAndDelete(req.params.id)
		if (!c) return res.status(404).json({ message: 'Not found' })
		res.json({ ok: true })
	} catch (err) {
		next(err)
	}
}
