// ✅ default export
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { api } from '../services/api.js'

const empty = { name: '', email: '', phone: '', address: '', notes: '' }

export default function ContactForm() {
	const { id } = useParams()
	const [form, setForm] = useState(empty)
	const [loading, setLoading] = useState(!!id)
	const [err, setErr] = useState('')
	const nav = useNavigate()

	useEffect(() => {
		if (!id) return
		;(async () => {
			try {
				const { data } = await api.get(`/contacts/${id}`)
				setForm({
					name: data.name,
					email: data.email,
					phone: data.phone,
					address: data.address ?? '',
					notes: data.notes ?? '',
				})
			} catch (e) {
				setErr(e?.response?.data?.message || e.message)
			} finally {
				setLoading(false)
			}
		})()
	}, [id])

	function onChange(e) {
		setForm({ ...form, [e.target.name]: e.target.value })
	}

	async function onSubmit(e) {
		e.preventDefault()
		try {
			setErr('')
			if (id) await api.put(`/contacts/${id}`, form)
			else await api.post('/contacts', form)
			nav('/')
		} catch (e) {
			setErr(e?.response?.data?.message || e.message)
		}
	}

	if (loading) return <p>Loading…</p>

	return (
		<form className='row' onSubmit={onSubmit}>
			<input
				className='input'
				name='name'
				value={form.name}
				onChange={onChange}
				placeholder='Name'
				required
			/>
			<input
				className='input'
				type='email'
				name='email'
				value={form.email}
				onChange={onChange}
				placeholder='Email'
				required
			/>
			<input
				className='input'
				name='phone'
				value={form.phone}
				onChange={onChange}
				placeholder='Phone'
				required
			/>
			<input
				className='input'
				name='address'
				value={form.address}
				onChange={onChange}
				placeholder='Address'
			/>
			<textarea
				className='textarea'
				name='notes'
				rows={4}
				value={form.notes}
				onChange={onChange}
				placeholder='Notes'
			/>
			{err && <p style={{ color: 'crimson' }}>{err}</p>}
			<div style={{ display: 'flex', gap: 8 }}>
				<button className='btn primary' type='submit'>
					{id ? 'Update' : 'Create'}
				</button>
				<button className='btn' type='button' onClick={() => nav(-1)}>
					Cancel
				</button>
			</div>
		</form>
	)
}
