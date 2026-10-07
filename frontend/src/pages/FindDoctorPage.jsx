import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

// A single Doctor Card component for the list
const DoctorCard = ({ doctor }) => (
  <div className="card-premium group hover:border-indigo-100 bg-white transition-all duration-500 shadow-xl shadow-slate-200/40 p-6 flex flex-col md:flex-row items-center gap-8 mb-6 animate-in fade-in slide-in-from-bottom-4">
    <div className="w-20 h-20 bg-indigo-50 rounded-2xl flex items-center justify-center text-4xl shadow-inner group-hover:bg-indigo-600 group-hover:text-white transition-all flex-shrink-0">
      👨‍⚕️
    </div>

    <div className="flex-grow text-center md:text-left">
      <div className="flex flex-col md:flex-row md:items-center gap-2 mb-1">
        <h2 className="text-xl font-black text-slate-900 tracking-tight group-hover:text-indigo-600 transition-colors">{doctor.name}</h2>
        <span className="inline-block px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded-full text-[9px] font-black uppercase tracking-widest border border-emerald-100 w-fit mx-auto md:mx-0">Verified</span>
      </div>
      <p className="text-indigo-600 font-black uppercase tracking-widest text-[9px] mb-3">{doctor.specialty} • {doctor.experience}Y Exp</p>
      
      <div className="flex items-center justify-center md:justify-start gap-2 text-slate-400">
        <span className="text-xs">📍</span>
        <span className="text-[10px] font-bold uppercase tracking-tight">{doctor.location}</span>
      </div>
    </div>

    <div className="min-w-[160px]">
      <Link
        to={`/book-appointment/${doctor._id}`}
        className="btn-premium w-full block py-4 text-[10px] font-black tracking-widest text-center shadow-lg shadow-indigo-100 group-hover:scale-[1.02] transition-transform"
      >
        VIEW SLOTS
      </Link>
    </div>
  </div>
);

const FindDoctorPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const searchInputRef = useRef(null);

  useEffect(() => {
    fetchFeaturedDoctors();
  }, []);

  const fetchFeaturedDoctors = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/doctors/search`);
      setDoctors(res.data);
    } catch (error) {
      console.error("Failed to fetch doctors", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/doctors/search?location=${searchQuery.trim()}`);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 pt-32 pb-24">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Search Section */}
        <div className="text-center mb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="inline-block px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase tracking-widest mb-6">
            Global Medical Network
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
            Find and Book the <span className="text-gradient">Best Care.</span>
          </h1>
          <p className="text-slate-500 font-medium max-w-2xl mx-auto text-lg mb-12">
            Search for certified doctors, specialized clinics, and modern hospitals within your metropolitan area.
          </p>

          <form onSubmit={handleSearch} className="max-w-3xl mx-auto relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-[32px] blur opacity-20 group-hover:opacity-30 transition duration-500"></div>
            <div className="relative flex bg-white rounded-[30px] p-2 shadow-2xl shadow-slate-200">
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Enter city or clinical region (e.g. Bangalore)..."
                className="w-full p-5 pl-8 bg-transparent outline-none font-medium text-slate-700 placeholder:text-slate-300"
              />
              <button
                type="submit"
                className="px-10 py-5 bg-slate-900 text-white rounded-[24px] font-black text-xs uppercase tracking-widest hover:bg-slate-800 transition-all active:scale-95 shadow-xl"
              >
                Scan Region
              </button>
            </div>
          </form>
        </div>

        {/* Featured Doctors Section */}
        <div className="mb-24">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Top Rated Specialists</h2>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mt-1">Ready for consultations</p>
            </div>
            <Link to="/doctors/search?location=" className="text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:underline underline-offset-4">
              View All Specialists →
            </Link>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 bg-white/50 rounded-[40px] border border-dashed border-slate-200">
               <div className="animate-spin h-8 w-8 border-4 border-indigo-500 border-t-transparent rounded-full mb-4"></div>
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Retrieving Medical Directory...</p>
            </div>
          ) : (
            <div className="grid lg:grid-cols-2 gap-6">
              {doctors.slice(0, 4).map(doc => (
                <DoctorCard key={doc._id} doctor={doc} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FindDoctorPage;