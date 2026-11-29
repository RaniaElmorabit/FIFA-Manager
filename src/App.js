import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchLeagues } from './redux/actions/leagueActions';
import './styles/App.css';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';

import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Logout from './pages/auth/Logout';

import LeagueList from './pages/leagues/LeagueList';
import LeagueDetail from './pages/leagues/LeagueDetail';
import AddLeague from './pages/leagues/AddLeague';
import EditLeague from './pages/leagues/EditLeague';

import ClubList from './pages/clubs/ClubList';
import ClubDetail from './pages/clubs/ClubDetail';
import AddClub from './pages/clubs/AddClub';
import EditClub from './pages/clubs/EditClub';

import PlayerList from './pages/players/PlayerList';
import PlayerDetail from './pages/players/PlayerDetail';
import AddPlayer from './pages/players/AddPlayer';
import EditPlayer from './pages/players/EditPlayer';

import MatchList from './pages/matchs/MatchList';
import MatchDetail from './pages/matchs/MatchDetail';
import AddMatch from './pages/matchs/AddMatch';
import EditMatch from './pages/matchs/EditMatch';

function PrivateRoute(props) {
  const isAuthenticated = useSelector(state => state.auth.isAuthenticated);
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }
  return props.children;
}

function App() {
  const dispatch = useDispatch();

  useEffect(function() {
    dispatch(fetchLeagues());
  }, [dispatch]);

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/logout" element={<Logout />} />

        <Route path="/" element={<PrivateRoute><Home /></PrivateRoute>} />
        <Route path="/about" element={<PrivateRoute><About /></PrivateRoute>} />

        <Route path="/leagues" element={<PrivateRoute><LeagueList /></PrivateRoute>} />
        <Route path="/leagues/:id" element={<PrivateRoute><LeagueDetail /></PrivateRoute>} />
        <Route path="/addLeague" element={<PrivateRoute><AddLeague /></PrivateRoute>} />
        <Route path="/leagues/:id/edit" element={<PrivateRoute><EditLeague /></PrivateRoute>} />

        <Route path="/clubs" element={<PrivateRoute><ClubList /></PrivateRoute>} />
        <Route path="/clubs/:id" element={<PrivateRoute><ClubDetail /></PrivateRoute>} />
        <Route path="/addclub" element={<PrivateRoute><AddClub /></PrivateRoute>} />
        <Route path="/clubs/:id/edit" element={<PrivateRoute><EditClub /></PrivateRoute>} />

        <Route path="/players" element={<PrivateRoute><PlayerList /></PrivateRoute>} />
        <Route path="/players/:id" element={<PrivateRoute><PlayerDetail /></PrivateRoute>} />
        <Route path="/addplayer" element={<PrivateRoute><AddPlayer /></PrivateRoute>} />
        <Route path="/players/:id/edit" element={<PrivateRoute><EditPlayer /></PrivateRoute>} />

        <Route path="/matchs" element={<PrivateRoute><MatchList /></PrivateRoute>} />
        <Route path="/matchs/:id" element={<PrivateRoute><MatchDetail /></PrivateRoute>} />
        <Route path="/addMatch" element={<PrivateRoute><AddMatch /></PrivateRoute>} />
        <Route path="/matchs/:id/edit" element={<PrivateRoute><EditMatch /></PrivateRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
