export function errorHandler(err, req, res, next) {
	// eslint-disable-line
	console.error('❌', err)
	const status = err.status || 400
	res.status(status).json({ message: err.message || 'Request failed' })
}
