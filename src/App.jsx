import {Route,Routes,useLocation} from "react-router-dom";
import AboutPage from "./pages/AboutPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import Navbar from "./components/Navbar.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import ForgetPassword from "./pages/ForgetPasswordPage";
import LeaguesPage from "./pages/leagues/LeaguesPage.jsx";
import ClubsPage from "./pages/clubs/ClubsPage.jsx";
import PlayersPage from "./pages/players/PlayersPage.jsx";
import MatchesPage from "./pages/matches/MatchesPage.jsx";
import AddClubPage from "./pages/clubs/AddClubPage";
import AddLeaguePage from "./pages/leagues/AddLeaguePage";
import AddPlayerPage from "./pages/players/AddPlayerPage";
import AddMatchPage from "./pages/matches/AddMatchPage";

function App() {
  const location=useLocation();
  const hideNavbar=
  location.pathname === "/register" 
  || location.pathname === "/login" 
  || location.pathname==="/forgetPassword";
  return (
    <div className="App">
      {!hideNavbar && <Navbar />}
      
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/about" element={<AboutPage/>}/>
        <Route path="/login" element={<LoginPage/>}/>
        <Route path="/register" element={<RegisterPage/>}/>
        <Route path="/forgetPassword" element={<ForgetPassword/>}/>
        <Route path="/leagues" element={<LeaguesPage/>}/>
        <Route path="/clubs" element={<ClubsPage/>}/>
        <Route path="/players" element={<PlayersPage/>}/>
        <Route path="/matches" element={<MatchesPage/>}/>
        <Route path="/add-club" element={<AddClubPage />} />
        <Route path="/add-league" element={<AddLeaguePage />} />
        <Route path="/add-player" element={<AddPlayerPage />} />
        <Route path="/add-match" element={<AddMatchPage />} />
      </Routes>
      
     
    </div>
  );
}

export default App;
