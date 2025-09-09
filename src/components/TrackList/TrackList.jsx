import { useEffect, useState } from "react"
import { deleteTrack, getAllTracks } from "../../../lib/api"
import "./TrackList.css"

const TrackList = ({ tracks, setTracks, setEditTrack, setCurrentlyPlaying }) => {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const getTracks = async () => {
    try {
      setLoading(true)
      setError("")
      const data = await getAllTracks()
      setTracks(Array.isArray(data) ? data : [])
    } catch (e) {
      setError("Failed to load tracks")
      setTracks([])
    } finally {
      setLoading(false)
    }
  }

  const removeTrack = async (trackId) => {
    try {
      await deleteTrack(trackId)
      await getTracks()
    } catch (e) {
      setError("Failed to delete track")
    }
  }

  const updateTrack = (track) => {
    setEditTrack(track)
  }

  useEffect(() => {
    getTracks()
  }, [])

  const list = Array.isArray(tracks) ? tracks : []

  if (loading) return <h1>Loading...</h1>
  if (error) return <h1>{error}</h1>

  return (
    <div className="trackList">
      {list.length ? (
        list.map((track) => (
          <div key={track._id} className="track">
            <p>{track.title} by {track.artist}</p>
            <button onClick={() => setCurrentlyPlaying(track)}>Play</button>
            <button onClick={() => updateTrack(track)}>Edit</button>
            <button onClick={() => removeTrack(track._id)}>Delete</button>
          </div>
        ))
      ) : (
        <h2>No tracks yet</h2>
      )}
    </div>
  )
}

export default TrackList
