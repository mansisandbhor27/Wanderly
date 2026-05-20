
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import HiddenPlaces from "./pages/HiddenPlaces";
import Planner from "./pages/Planner";
import Budget from "./pages/Budget";
import MapView from "./pages/MapView";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import HomePage from "./pages/HomePage";
import PlaceDetails from "./pages/PlaceDetails";
import Favorites from "./pages/Favorites";
import MyTrips
from "./pages/MyTrips";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  
const isAuth =
localStorage.getItem(
  "token"
);

  return (
    <Router>
  <ScrollToTop />
      {isAuth ? (
        <>
          <Routes>

            {/* PLACE DETAILS */}
            <Route
              path="/places/:id"
              element={
                <>
                  <Navbar />
                  <PlaceDetails />
                </>
              }
            />

            {/* HOME */}
            <Route
              path="/"
              element={<HomePage />}
            />
            <Route
  path="/my-trips"
  element={
    <>
      <Navbar />
      <div className="p-4">
        <MyTrips />
      </div>
    </>
  }
/>
            {/* DASHBOARD */}
            <Route
              path="/HomePage"
              element={
                <>
                  <Navbar />
                  <div className="p-4">
                    <Dashboard />
                  </div>
                </>
              }
            />

            {/* HIDDEN PLACES */}
            <Route
              path="/places"
              element={
                <>
                  <Navbar />
                  <div className="p-4">
                    <HiddenPlaces />
                  </div>
                </>
              }
            />

            {/* PLANNER */}
            <Route
              path="/planner"
              element={
                <>
                  <Navbar />
                  <div className="p-4">
                    <Planner />
                  </div>
                </>
              }
            />

            {/* FAVORITES */}
            <Route
              path="/favorites"
              element={
                <>
                  <Navbar />
                  <Favorites />
                </>
              }
            />

            {/* BUDGET */}
            <Route
              path="/budget"
              element={
                <>
                  <Navbar />
                  <div className="p-4">
                    <Budget />
                  </div>
                </>
              }
            />

            {/* MAP */}
            <Route
              path="/map"
              element={
                
                <>
                  <Navbar />
                  <div className="p-4">
                    <MapView />
                  </div>
                </>
              }
            />
            
 
            

            {/* FALLBACK */}
            <Route
              path="*"
              element={<Navigate to="/" />}
            />

          </Routes>
        </>
      ) : (
        <Routes>

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/signup"
            element={<Signup />}
          />

          <Route
            path="*"
            element={<Navigate to="/login" />}
          />

        </Routes>
      )}
    </Router>
  );
}

export default App;