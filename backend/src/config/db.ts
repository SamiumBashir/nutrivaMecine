import mongoose from 'mongoose'

let isConnected = false

export const connectDB = async () => {
  if (isConnected) return true

  const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/nutriva'

  try {
    const conn = await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    })
    isConnected = true
    console.log(`MongoDB connected: ${conn.connection.host}`)
    return true
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    console.warn('MongoDB connection failed:', message)
    return false
  }
}

export const isDBConnected = () => isConnected

export default mongoose