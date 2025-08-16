import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api } from '../services/api.js'

export default function ViewContact() {
	const { id } = useParams()
	const [c, setC] = useState(null)
	const [err, setErr] = useState('')

	useEffect(() => {
		;(async () => {
			try {
				const { data } = await api.get(`/contacts/${id}`)
				setC(data)
			} catch (e) {
				setErr(e?.response?.data?.message || e.message)
			}
		})()
	}, [id])

	if (err) return <p style={{ color: 'crimson' }}>{err}</p>
	if (!c) return <p>Loading…</p>

	return (
		<div className='row'>
			<h3>{c.name}</h3>
			<div>
				<b>Email:</b> {c.email}
			</div>
			<div>
				<b>Phone:</b> {c.phone}
			</div>
			<div>
				<b>Address:</b> {c.address}
			</div>
			<div>
				<b>Notes:</b> {c.notes}
			</div>
			<div style={{ display: 'flex', gap: 8 }}>
				<Link className='btn' to={`/edit/${c._id}`}>
					Edit
				</Link>
				<Link className='btn' to='/'>
					Back
				</Link>
			</div>
		</div>
	)
}
