import {Routes, Route} from 'react-router-dom'
import Home from './routes/Home.tsx'
import Login from './routes/Login.tsx'
import './App.css'

export default function App() {
    return (
        <>

            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/login" element={<Login/>}></Route>
                <Route path="/library" element={
                    <div className="placeholder-page">
                        <div className="placeholder-icon">♪</div>
                        <h2>Library</h2>
                        <p>Coming soon.</p>
                    </div>
                }/>
                <Route path="/rooms" element={
                    <div className="placeholder-page">
                        <div className="placeholder-icon">⌁</div>
                        <h2>Rooms</h2>
                        <p>Coming soon.</p>
                    </div>
                }/>
                <Route path="/playlists" element={
                    <div className="placeholder-page">
                        <div className="placeholder-icon">♫</div>
                        <h2>Playlists</h2>
                        <p>Coming soon.</p>
                    </div>
                }/>
            </Routes>
        </>
    )
}
