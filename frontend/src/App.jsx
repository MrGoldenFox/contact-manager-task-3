import { NavLink, Route, Routes } from 'react-router-dom'
import ContactForm from './pages/ContactForm.jsx'
import ContactList from './pages/ContactList.jsx'
import ViewContact from './pages/ViewContact.jsx'

export default function App() {
	return (
		<div className='container'>
			<header className='header'>
				<h2>Contact Manager</h2>
				<nav className='nav'>
					<NavLink to='/' end>
						Contacts
					</NavLink>
					<NavLink to='/new'>Add Contact</NavLink>
				</nav>
			</header>

			<Routes>
				<Route path='/' element={<ContactList />} />
				<Route path='/new' element={<ContactForm />} />
				<Route path='/edit/:id' element={<ContactForm />} />
				<Route path='/view/:id' element={<ViewContact />} />
				<Route path='*' element={<div>Not Found</div>} />
			</Routes>

			<footer className='footer'>
				<a href='http://localhost:4000' target='_blank' rel='noreferrer'>
					API
				</a>
			</footer>
		</div>
	)
}
