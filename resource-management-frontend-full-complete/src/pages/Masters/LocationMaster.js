
import { useEffect, useState } from 'react';
import API from '../../services/api';

const LocationMaster = () => {
  const [locations, setLocations] = useState([]);
  const [newLocation, setNewLocation] = useState('');

  const fetchLocations = async () => {
    const res = await API.get('/locations');
    setLocations(res.data);
  };

  const addLocation = async () => {
    await API.post('/locations', { name: newLocation });
    setNewLocation('');
    fetchLocations();
  };

  useEffect(() => {
    fetchLocations();
  }, []);

  return (
    <div className="container">
      <h3>Location Master</h3>
      <input
        value={newLocation}
        onChange={(e) => setNewLocation(e.target.value)}
        className="form-control mb-2"
        placeholder="New Location"
      />
      <button onClick={addLocation} className="btn btn-success mb-3">Add</button>
      <ul className="list-group">
        {locations.map((loc) => (
          <li key={loc.id} className="list-group-item">{loc.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default LocationMaster;
