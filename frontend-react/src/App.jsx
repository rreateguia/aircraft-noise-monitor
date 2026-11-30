
import { useState, useEffect } from 'react'
import Header from './components/Header'
import NoiseChart from './components/NoiseChart'
function App() {

  // 1. useState declarations
  const [measurements, setMeasurements] = useState([])
  const [error, setError] = useState(null)
  const [selectedStation, setSelectedStation] = useState('all')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [stations, setStations] = useState([])
  const [aircraft, setAircraft] = useState([])
  const [newStationId, setNewStationId] = useState('')
  const [newAircraftId, setNewAircraftId] = useState('')
  const [newNoiseLevel, setNewNoiseLevel] = useState('')
  const [newTimestamp, setNewTimestamp] = useState('')
  const [formError, setFormError] = useState(null)
  const [formSuccess, setFormSuccess] = useState(null)

  // 2. Calculations and filtered data
  const filteredMeasurements = measurements.filter(m => {
    const matchesStation =
      selectedStation === 'all' ||
      String(m.station_id) === selectedStation

    const measurementDate = m.timestamp.slice(0, 10)

    const matchesStartDate =
      !startDate || measurementDate >= startDate

    const matchesEndDate =
      !endDate || measurementDate <= endDate

    return matchesStation && matchesStartDate && matchesEndDate
  })
  const averageNoise = filteredMeasurements.length > 0
    ? filteredMeasurements.reduce(
        (total, measurement) => total + measurement.noise_level_db,
        0
      ) / filteredMeasurements.length
    : 0

  const maxNoise = filteredMeasurements.length > 0
    ? Math.max(...filteredMeasurements.map(m => m.noise_level_db))
    : 0

  const minNoise = filteredMeasurements.length > 0
    ? Math.min(...filteredMeasurements.map(m => m.noise_level_db))
    : 0

  // 3. First useEffect: fetch measurements
  useEffect(() => {
    const fetchMeasurements = async () => {
      try {
        const response = await fetch(
          'http://localhost:8000/api/measurements'
        )

        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`)
        }

        const data = await response.json()
        setMeasurements(data)

      } catch (error) {
        console.error('Error fetching measurements:', error)
        setError(error.message)
      }
    }

    fetchMeasurements()
  }, [])

  // 4. Second useEffect: fetch stations and aircraft
  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const [stationsResponse, aircraftResponse] = await Promise.all([
          fetch('http://localhost:8000/api/stations'),
          fetch('http://localhost:8000/api/aircraft')
        ])

        if (!stationsResponse.ok || !aircraftResponse.ok) {
          throw new Error('Could not load stations or aircraft')
        }

        const stationsData = await stationsResponse.json()
        const aircraftData = await aircraftResponse.json()
        console.log('Aircraft data:', aircraftData)
        setStations(stationsData)
        setAircraft(aircraftData)

      } catch (error) {
        console.error('Error loading form options:', error)
        setError(error.message)
      }
    }

    fetchOptions()
  }, [])

  const handleSubmit = async (event) => {
    event.preventDefault()
    const noiseLevel = Number(newNoiseLevel)
    const measurementDate = new Date(newTimestamp)

    if (!newStationId || !newAircraftId) {
      setFormError('Please select a station and an aircraft.')
      return
    }

    if (!Number.isFinite(noiseLevel) || noiseLevel <= 0 || noiseLevel > 200) {
      setFormError('Noise level must be between 0 and 200 dB.')
      return
    }

    if (!newTimestamp || Number.isNaN(measurementDate.getTime())) {
      setFormError('Please enter a valid date and time.')
      return
    }
    setFormError(null)
    setFormSuccess(null)

    try {
      const response = await fetch('http://localhost:8000/api/measurements', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          station_id: Number(newStationId),
          aircraft_id: Number(newAircraftId),
          noise_level_db: Number(newNoiseLevel),
          timestamp: new Date(newTimestamp).toISOString()
        })
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.detail || 'Error creating measurement')
      }

      const createdMeasurement = await response.json()

      setMeasurements(prev => [...prev, createdMeasurement])
      setFormSuccess('Measurement created successfully!')


    } catch (error) {
      setFormError(error.message)
      setFormSuccess(null)
    }
  }
  const handleNewMeasurement = () => {
    setNewStationId('')
    setNewAircraftId('')
    setNewNoiseLevel('')
    setNewTimestamp('')
    setFormError(null)
    setFormSuccess(null)
  }

  const handleDelete = async (measurementId) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete measurement #${measurementId}?`
    )

    if (!confirmed) {
      return
    }

    try {
      const response = await fetch(
        `http://localhost:8000/api/measurements/${measurementId}`,
        {
          method: 'DELETE'
        }
      )

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.detail || 'Could not delete measurement')
      }

      setMeasurements(prev =>
        prev.filter(measurement => measurement.id !== measurementId)
      )

    } catch (error) {
      alert(`Error deleting measurement: ${error.message}`)
    }
  }
  // 5. Return JSX
  return (
    <div>
      <Header
        title="Aircraft Noise Monitor"
        subtitle="Airport noise monitoring dashboard"
      />

      {/* Stats cards */}
      <div className="stats-container">

        <div className="stats-card">
          <h3>Total Measurements</h3>
          <p>{measurements.length}</p>
        </div>

        <div className="stats-card">
          <h3>Average Noise Level</h3>
          <p>{averageNoise.toFixed(2)} dB</p>
        </div>

        <div className="stats-card">
          <h3>Maximum Noise Level</h3>
          <p>{maxNoise.toFixed(2)} dB</p>
        </div>

        <div className="stats-card">
          <h3>Minimum Noise Level</h3>
          <p>{minNoise.toFixed(2)} dB</p>
        </div>

      </div>

      {/* Add Measurement Form */}
      <section className="measurement-section">
        <h2>Add New Measurement</h2>

        <form className="measurement-form" onSubmit={handleSubmit}>
          <label>
            Station
            <select
              value={newStationId}
              onChange={(e) => setNewStationId(e.target.value)}
              required
            >
              <option value="">Select a station</option>
              {stations.map(station => (
                <option key={station.id} value={station.id}>
                  {station.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Aircraft
            <select
              value={newAircraftId}
              onChange={(e) => setNewAircraftId(e.target.value)}
              required
            >
              <option value="">Select an aircraft</option>
              {aircraft.map(item => (
                <option key={item.id} value={item.id}>
                  {item.flight_number} - {item.airline}
                </option>
              ))}
            </select>
          </label>

          <label>
            Noise Level (dB)
            <input
              type="number"
              min="0.01"
              max="200"
              step="0.01"
              value={newNoiseLevel}
              onChange={(e) => setNewNoiseLevel(e.target.value)}
              required
            />
          </label>

          <label>
            Date and Time
            <input
              type="datetime-local"
              value={newTimestamp}
              onChange={(e) => setNewTimestamp(e.target.value)}
              required
            />
          </label>

          <button type="submit">Add Measurement</button>
        </form>

        {formError && (
          <p className="form-error">{formError}</p>
        )}

        {formSuccess && (
          <div className="success-panel">
            <p>{formSuccess}</p>
            <button type="button" onClick={handleNewMeasurement}>
              Create Another Measurement
            </button>
          </div>
        )}
      </section>

      {/* Filter Container */}
      <div className="filter-container">
        <label htmlFor="station-filter">
          Filter by Station:
        </label>

        <select
          id="station-filter"
          value={selectedStation}
          onChange={e => setSelectedStation(e.target.value)}
        >
          <option value="all">All Stations</option>

          {stations.map(station => (
            <option key={station.id} value={station.id}>
              {station.name}
            </option>
          ))}
        </select>

        <label htmlFor="start-date">From:</label>
        <input
          id="start-date"
          type="date"
          value={startDate}
          onChange={e => setStartDate(e.target.value)}
        />

        <label htmlFor="end-date">To:</label>
        <input
          id="end-date"
          type="date"
          value={endDate}
          onChange={e => setEndDate(e.target.value)}
        />

      </div>

      {/* Noise Chart*/}

      <h2>Noise Level Over Time</h2>

      <NoiseChart measurements={filteredMeasurements} />

      {error && <p>Error: {error}</p>}

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Station ID</th>
            <th>Aircraft ID</th>
            <th>Timestamp</th>
            <th>Noise Level</th>
          </tr>
        </thead>

        <tbody>
          {filteredMeasurements.map(measurement => (
            <tr key={measurement.id}>
              <td>{measurement.id}</td>
              <td>{measurement.station_id}</td>
              <td>{measurement.aircraft_id}</td>
              <td>{measurement.timestamp}</td>
              <td>{measurement.noise_level_db} dB</td>
              <td>
                <button
                  type="button"
                  className="delete-button"
                  onClick={() => handleDelete(measurement.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
    </table>
    </div>
  )
  
}

export default App
