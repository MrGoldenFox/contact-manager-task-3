// ✅ default export
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ContactItem from '../components/ContactItem.jsx'
import { api } from '../services/api.js'

export default function ContactList() {
	const [contacts, setContacts] = useState([])
	const [q, setQ] = useState('')
	const [loading, setLoading] = useState(true)
	const [err, setErr] = useState('')

	async function fetchContacts(query = '') {
		try {
			setLoading(true)
			setErr('')
			const res = await api.get('/contacts', { params: { q: query } })
			setContacts(res.data)
		} catch (e) {
			setErr(e?.response?.data?.message || e.message)
		} finally {
			setLoading(false)
		}
	}

	useEffect(() => {
		fetchContacts()
	}, [])

	async function handleDelete(id) {
		if (!confirm('Delete this contact?')) return
		try {
			await api.delete(`/contacts/${id}`)
			fetchContacts(q)
		} catch (e) {
			alert(e?.response?.data?.message || e.message)
		}
	}

	return (
		<>
			<div className='row' style={{ gridTemplateColumns: '1fr auto auto' }}>
				<input
					className='input'
					value={q}
					onChange={e => setQ(e.target.value)}
					placeholder='Search by name / email / phone'
				/>
				<button className='btn' onClick={() => fetchContacts(q)}>
					Search
				</button>
				<Link to='/new'>
					<button className='btn primary'>Add</button>
				</Link>
			</div>

			{err && <p style={{ color: 'crimson' }}>{err}</p>}
			{loading ? (
				<p>Loading…</p>
			) : contacts.length === 0 ? (
				<p>No contacts yet.</p>
			) : (
				<>
					<div className='grid-head'>
						<div>Name</div>
						<div>Email</div>
						<div>Phone</div>
						<div>Address</div>
						<div></div>
					</div>
					{contacts.map(c => (
						<ContactItem key={c._id} c={c} onDelete={handleDelete} />
					))}
				</>
			)}
		</>
	)
}
