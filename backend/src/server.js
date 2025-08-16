import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import morgan from 'morgan'
import { connectDB } from './db.js'
import { errorHandler } from './middleware/errorHandler.js'
import contactRoutes from './routes/contactRoutes.js'

dotenv.config()

const app = express()
app.use(morgan('dev'))
app.use(express.json())
app.use(cors({ origin: process.env.CORS_ORIGIN }))

app.get('/', (req, res) => res.send('Contact Manager API'))
app.use('/api/contacts', contactRoutes)
app.use(errorHandler)

const port = process.env.PORT || 4000
connectDB(process.env.MONGODB_URI)
	.then(() =>
		app.listen(port, () => console.log(`🚀 API on http://localhost:${port}`))
	)
	.catch(e => {
		console.error('DB connect error:', e)
		process.exit(1)
	})
