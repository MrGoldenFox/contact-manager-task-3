import { Link } from 'react-router-dom'

export default function ContactItem({ c, onDelete }) {
	return (
		<div className='grid-row'>
			<div>
				<strong>{c.name}</strong>
			</div>
			<div>{c.email}</div>
			<div>{c.phone}</div>
			<div>{c.address}</div>
			<div className='actions'>
				<Link className='btn' to={`/view/${c._id}`}>
					View
				</Link>
				<Link className='btn' to={`/edit/${c._id}`}>
					Edit
				</Link>
				<button className='btn danger' onClick={() => onDelete(c._id)}>
					Delete
				</button>
			</div>
		</div>
	)
}
