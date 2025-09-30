import "./App.css";
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import {useState} from 'react';
import Intro from './pages/Intro';
import RepairShop from './pages/RepairShop';
import UserDevice from './pages/UserDevice';
import CarSystem from './pages/CarSystem';
import EventsTrigger from './pages/EventsTrigger';

import RouteBodyClass from './components/RouteBodyClass';

export default function App() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <Router>
            <RouteBodyClass>
                <div className={`menu ${isMenuOpen ? 'menu-open' : ''}`}>
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="menu-button"
                    >
                        <svg
                            style={{width: "24px", height: "24px"}}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                            />
                        </svg>
                    </button>

                    <nav>
                        <Link to="/">Intro</Link>
                        <Link to="/repairshop">Repair Shop Device</Link>
                        <Link to="/userdevice">User Device</Link>
                        <Link to="/carsystem">Car System</Link>
                        <Link to="/eventstrigger">Events Trigger</Link>
                    </nav>
                </div>
                <Routes>
                    <Route path="/" element={<Intro />} />
                    <Route path="/repairshop" element={<RepairShop />} />
                    <Route path="/userdevice" element={<UserDevice />} />
                    <Route path="/carsystem" element={<CarSystem />} />
                    <Route path="/eventstrigger" element={<EventsTrigger />} />
                </Routes>
            </RouteBodyClass>
        </Router>
    );
}
