import mongoose from 'mongoose'

const ContactSchema = new mongoose.Schema(
	{
		name: { type: String, required: true, trim: true },
		email: {
			type: String,
			required: true,
			trim: true,
			lowercase: true,
			unique: true,
		},
		phone: { type: String, required: true, trim: true },
		address: { type: String, default: '' },
		notes: { type: String, default: '' },
	},
	{ timestamps: true }
)

ContactSchema.index({ name: 'text', email: 'text', phone: 'text' })

export default mongoose.model('Contact', ContactSchema)
