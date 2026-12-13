import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import Home from './HomePage';
import MountainPaths from './MountainPaths';
import SpellingOnTheHighSeas from './SpellingOnTheHighSeas';
import './App.css';

function Navbar() {
  const navigate = useNavigate();

  return (
    <div>
      	<table>
        	<tr>
          		<th>
            		<a href="https://github.com/jackb77932-hub">GitHub</a>
          		</th>
				<th>
            		<a href="https://www.linkedin.com/in/jack-brinkman1">LinkedIn</a>
          		</th>
        	</tr>
    	</table>
      	<table>
        	<tbody>
          		<tr>
            		<th>
              			<button className="navButton" onClick={() => navigate('/')}>
                			Home
              			</button>
            		</th>
            		<th>
              			<button className="navButton" onClick={() => navigate('/MountainPaths')}>
                			Mountain Paths
              			</button>
            		</th>
            		<th>
              			<button className="navButton" onClick={() => navigate('/SpellingOnTheHighSeas')}>
                			Spelling on the High Seas
              			</button>
            		</th>
          		</tr>
        	</tbody>
      	</table>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/MountainPaths" element={<MountainPaths />} />
        <Route path="/SpellingOnTheHighSeas" element={<SpellingOnTheHighSeas />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
