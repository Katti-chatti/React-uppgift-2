import { useState, useEffect } from 'react';
import ProfileCard from './components/ProfileCard';
import Temperature from './components/Temperature';

//Visa upp komponenterna
function App() {
  useEffect(() => {
    console.log("App loaded!");
  }, []);

const [showProfile, setShowProfile] = useState(true);

return (
  <div>
    <h1>Uppgift 2</h1>
    <button onClick={() => setShowProfile(!showProfile)}>
      Toggle profile
    </button>

    {showProfile && (
      <ProfileCard
      name='Katrina Afram'
      job='Fullstack Developer'
      city='Stockholm'
      />
    )}

    <Temperature />
  </div>
)
};

export default App;
