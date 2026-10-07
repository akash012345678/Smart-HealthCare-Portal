import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const BookingPage = () => {
  const { doctorId } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    contactNumber: '',
    city: '',
    age: '',
    gender: '',
    notes: '',
    appointmentDate: new Date().toISOString().split('T')[0],
    timeSlot: ''
  });
  const [busySlots, setBusySlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  // Typical shift: 9:00 AM to 5:00 PM (hourly)
  const allSlots = [
    "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", 
    "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"
  ];

  useEffect(() => {
    if (formData.appointmentDate) {
      fetchBusySlots();
    }
  }, [formData.appointmentDate]);

  const fetchBusySlots = async () => {
    try {
      setLoadingSlots(true);
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/consultations/busy-slots/${doctorId}/${formData.appointmentDate}`);
      setBusySlots(res.data);
    } catch (error) {
      console.error("Failed to fetch busy slots", error);
    } finally {
      setLoadingSlots(false);
    }
  };

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!formData.timeSlot) {
      toast.error("Please select a time slot.");
      return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
      toast.error("Please log in to book an appointment.");
      return;
    }

    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/consultations/book`,
        {
          doctorId,
          ...formData,
          advanceAmount: 500
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success('Appointment booked successfully!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to book appointment.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 pt-32 pb-24">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="grid lg:grid-cols-5 gap-12 items-start">

          <div className="lg:col-span-3">
            <div className="card-premium bg-white shadow-2xl shadow-slate-200/50 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-indigo-600"></div>

              <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-8 pl-4 flex items-center gap-3">
                <span className="text-2xl">📋</span> Patient Protocol
              </h2>

              <form onSubmit={handleBooking} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Choose Date</label>
                        <input
                        type="date"
                        name="appointmentDate"
                        min={new Date().toISOString().split('T')[0]}
                        value={formData.appointmentDate}
                        onChange={onChange}
                        required
                        className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-medium text-slate-700 h-[60px]"
                        />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Biological Gender</label>
                        <select
                        name="gender"
                        value={formData.gender}
                        onChange={onChange}
                        required
                        className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-medium text-slate-700 h-[60px]"
                        >
                        <option value="" disabled>Select Matrix</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                        </select>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Select Available Time Slot</label>
                    {loadingSlots ? (
                        <div className="flex items-center gap-3 p-6 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                            <div className="animate-spin h-4 w-4 border-2 border-indigo-500 border-t-transparent rounded-full"></div>
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Verifying Slots...</span>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            {allSlots.map(slot => {
                                const isBusy = busySlots.includes(slot);
                                return (
                                    <button
                                        key={slot}
                                        type="button"
                                        disabled={isBusy}
                                        onClick={() => setFormData({...formData, timeSlot: slot})}
                                        className={`p-3 rounded-xl border text-[10px] font-black transition-all ${
                                            formData.timeSlot === slot 
                                            ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-200' 
                                            : isBusy 
                                            ? 'bg-slate-100 border-slate-100 text-slate-400 cursor-not-allowed opacity-50'
                                            : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-600 hover:text-indigo-600'
                                        }`}
                                    >
                                        {slot}
                                        {isBusy && <span className="block text-[8px] opacity-60">TAKEN</span>}
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Secure Contact</label>
                    <input
                      type="tel"
                      name="contactNumber"
                      value={formData.contactNumber}
                      onChange={onChange}
                      placeholder="+91 XXXXX"
                      required
                      className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-medium text-slate-700"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">City</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={onChange}
                      placeholder="City"
                      required
                      className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-medium text-slate-700"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Age</label>
                    <input
                      type="number"
                      name="age"
                      value={formData.age}
                      onChange={onChange}
                      placeholder="Age"
                      required
                      className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-medium text-slate-700"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Clinical Notes</label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={onChange}
                    placeholder="Describe symptoms..."
                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl h-24 focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-medium text-slate-700 resize-none shadow-inner"
                  />
                </div>

                <button
                  type="submit"
                  disabled={!formData.timeSlot}
                  className="w-full btn-premium py-5 font-black tracking-widest bg-gradient-to-r from-indigo-500 to-cyan-500 shadow-xl shadow-indigo-100 transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3 disabled:opacity-50 disabled:hover:scale-100"
                >
                  <span>🔐</span>
                  <span>Confirm and Secure Slot</span>
                </button>

                <p className="text-center text-[8px] text-slate-400 font-black uppercase tracking-[0.2em]">Matrix Secured Transaction • ₹500 Advance Required</p>
              </form>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="card-premium bg-slate-900 border-none shadow-2xl shadow-indigo-900/20 text-white p-10 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-[60px] -mr-16 -mt-16"></div>
              <div className="relative z-10">
                <h3 className="text-xl font-black tracking-widest text-indigo-400 uppercase mb-8">Consultation Support</h3>
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <span className="text-2xl">🛰️</span>
                    <div>
                      <p className="text-xs font-bold text-white uppercase tracking-tight">Virtual Link Available</p>
                      <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">High-def video consultation ready</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span className="text-2xl">🛡️</span>
                    <div>
                      <p className="text-xs font-bold text-white uppercase tracking-tight">Verified Specialist</p>
                      <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">Certified clinical professionals</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span className="text-2xl">⌛</span>
                    <div>
                      <p className="text-xs font-bold text-white uppercase tracking-tight">Zero-wait Protocol</p>
                      <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">Confirmed priority scheduling</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="card-premium bg-white border-dashed border-2 border-indigo-100 flex flex-col items-center text-center p-8">
              <p className="text-slate-500 font-medium text-sm mb-6">Joining an existing session?</p>
              <button
                onClick={() => navigate(`/video-call/room-${Math.floor(Math.random() * 1000)}`)}
                className="text-indigo-600 font-black text-[10px] uppercase tracking-widest hover:bg-indigo-50 px-6 py-3 rounded-2xl transition-all border border-indigo-100 flex items-center gap-3"
              >
                <span>📹</span> Join Stream Room
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default BookingPage;