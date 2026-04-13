import { useEffect, useState } from 'react';

function App() {
  const [msg, setMsg] = useState('Loading...');

  useEffect(() => {
    fetch('/health')
      .then(res => res.json())
      .then(data => setMsg(data.status))
      .catch(err => {
        console.error(err);
        setMsg("Error fetching data");
      });
  }, []);

  return (
    <div>
      <h1>Frontend</h1>
      <p>{msg}</p>
    </div>
  );
}

export default App;