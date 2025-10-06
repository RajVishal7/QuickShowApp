import React from 'react';
import Navbar from './components/Navbar';
import { Route, Routes, useLocation, Outlet } from 'react-router-dom';
import Home from './pages/Home';
import Movies from './pages/Movies';
import MovieDetails from './pages/MovieDetails';
import SeatLayout from './pages/SeatLayout';
import Favorite from './pages/Favorite';
import MyBookings from './pages/MyBookings';
import { Toaster } from 'react-hot-toast';
import Footer from './components/Footer';

//Admin pages
import ListBookings from './pages/Admin/ListBookings';
import ListShows from './pages/Admin/ListShows';
import AddShows from './pages/Admin/AddShows';
import Dashboard from './pages/Admin/Dashboard';
import Admin from './pages/Admin/Admin';
import Layout from './pages/Admin/Layout';
import Loading from './components/Loading';

const App = () => {
    const isAdminRoute = useLocation().pathname.startsWith('/admin')

    return (
        <>
            <Toaster />
            {!isAdminRoute && <Navbar />}

            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/movies' element={<Movies />} />
                <Route path='/movies/:id' element={<MovieDetails />} />
                <Route path='/movies/:id/:date' element={<SeatLayout />} />
                <Route path='/my-bookings' element={<MyBookings />} />
                <Route path='/loading/:nextUrl' element={<Loading/>} />
                <Route path='/favorite' element={<Favorite />} />
                
                <Route path='/admin' element={<Layout/>}>
                    <Route index element={<Dashboard />} />
                    <Route path="add-shows" element={<AddShows />} />
                    <Route path="list-shows" element={<ListShows />} />
                    <Route path="list-bookings" element={<ListBookings />} />
                </Route>
            </Routes>

            {!isAdminRoute && <Footer />}
        </>
    );
};

export default App;
