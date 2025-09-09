import axios from "axios"

const origin = (import.meta.env.VITE_BACK_END_SERVER_URL || "/api").replace(/\/+$/, "")

const getAllTracks = async () => {
  try {
    const url = `${origin}/tracks`
    const response = await axios.get(url)
    const data = response.data
    return Array.isArray(data) ? data : (data?.data ?? [])
  } catch (error) {
    console.error(error)
    return []
  }
}

const createTrack = async (data) => {
  try {
    const url = `${origin}/tracks`
    const response = await axios.post(url, data)
    return response.data
  } catch (error) {
    console.error(error)
    throw error
  }
}

const updateTrack = async (trackId, data) => {
  try {
    const url = `${origin}/tracks/${trackId}`
    const response = await axios.put(url, data)
    return response.data
  } catch (error) {
    console.error(error)
    throw error
  }
}

const deleteTrack = async (id) => {
  try {
    const url = `${origin}/tracks/${id}`
    const response = await axios.delete(url)
    return response.data
  } catch (error) {
    console.error(error)
    throw error
  }
}

export { createTrack, deleteTrack, getAllTracks, updateTrack }
