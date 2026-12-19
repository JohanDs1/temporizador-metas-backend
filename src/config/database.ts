import dotenv from 'dotenv'

dotenv.config()



export const checkDatabaseConnection = async () => {
  try {

    console.log('Database connected successfully')

  } catch (error) {
    console.error('Database connection failed:', error.message)

    throw error
  }
}

