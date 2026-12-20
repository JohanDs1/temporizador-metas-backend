import app from './app.js'
import { checkDatabaseConnection } from './config/database.js'

const port = Number(process.env.PORT) || 3000

const startServer = async () => {
  try {
    await checkDatabaseConnection()


    app.listen(port, '0.0.0.0', () => {
      console.log(`Server running on port ${port}`)
    })
  } catch (error) {
    console.error('Failed to start server')

    process.exit(1)
  }
}

startServer()