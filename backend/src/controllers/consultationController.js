import Consultation from '../models/Consultation.js';
import Surgery from '../models/Surgery.js'; 
import User from '../models/User.js';
import sendEmail from '../utils/sendEmail.js';

// ✅ Book a new consultation (doctor required, surgery optional)
export const bookConsultation = async (req, res) => {
  const { 
    doctorId, surgeryId, notes, contactNumber, 
    age, gender, city, advanceAmount,
    appointmentDate, timeSlot 
  } = req.body;

  try {
    // ✅ Check for collision (Conflict Prevention)
    const existingBooking = await Consultation.findOne({
      doctor: doctorId,
      appointmentDate,
      timeSlot,
      status: { $ne: 'Cancelled' }
    });

    if (existingBooking) {
      return res.status(400).json({ 
        message: `This time slot (${timeSlot}) on ${appointmentDate} is already reserved for this specialist.` 
      });
    }

    // ✅ Get Doctor Details for email
    const doctor = await User.findById(doctorId);
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });

    const newConsultation = new Consultation({
      patient: req.user.id,        
      patientName: req.user.name,  
      doctor: doctorId,            
      surgery: surgeryId || null,  
      contactNumber,
      age,
      gender,
      city,
      advanceAmount,
      notes,
      appointmentDate,
      timeSlot
    });

    const savedConsultation = await newConsultation.save();

    // ✅ Trigger Professional Email Confirmation
    try {
      const emailOptions = {
        email: req.user.email,
        subject: 'Appointment Confirmed - SmartHealth Portal',
        message: `Hello ${req.user.name},\n\nYour medical appointment at SmartHealth has been successfully secured.\n\n--- APPOINTMENT PROTOCOL ---\nDoctor: Dr. ${doctor.name}\nSpecialist: ${doctor.specialty}\nDate: ${appointmentDate}\nTime Slot: ${timeSlot}\nLocation: ${doctor.location}\n\nThank you for choosing SmartHealth for your clinical care.\n\nBest regards,\nThe SmartHealth Medical Team`,
      };
      await sendEmail(emailOptions);
    } catch (emailErr) {
      console.error("⚠️ Email notification failed:", emailErr.message);
      // We don't return error here because booking was successful
    }

    res.status(201).json(savedConsultation);
  } catch (error) {
    console.error("❌ Error booking consultation:", error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// ✅ Fetch logged-in patient's consultations
export const getMyConsultations = async (req, res) => {
  try {
    const consultations = await Consultation.find({ patient: req.user.id })
      .populate('doctor', 'name email')   // Show doctor info
      .populate('surgery', 'name')        // Show surgery info if exists
      .sort({ date: -1 });

    res.json(consultations);
  } catch (error) {
    console.error("❌ Error fetching consultations:", error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// ✅ Fetch consultations for a doctor (doctor dashboard)
export const getDoctorConsultations = async (req, res) => {
  try {
    const consultations = await Consultation.find({ doctor: req.user.id })
      .populate('patient', 'name email')  // Show patient info
      .populate('surgery', 'name')
      .sort({ date: -1 });

    res.json(consultations);
  } catch (error) {
    console.error("❌ Error fetching doctor consultations:", error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// ✅ Fetch busy slots for a doctor on a specific date
export const getBusySlots = async (req, res) => {
  const { doctorId, date } = req.params; // date format: YYYY-MM-DD
  try {
    const consultations = await Consultation.find({ 
      doctor: doctorId, 
      appointmentDate: date,
      status: { $ne: 'Cancelled' }
    }).select('timeSlot');
    
    const busySlots = consultations.map(c => c.timeSlot);
    res.json(busySlots);
  } catch (error) {
    console.error("❌ Error fetching busy slots:", error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// ✅ Update consultation status (doctor/admin)
export const updateConsultationStatus = async (req, res) => {
  const { consultationId } = req.params;
  const { status } = req.body;

  try {
    const consultation = await Consultation.findById(consultationId);
    if (!consultation) {
      return res.status(404).json({ message: 'Consultation not found' });
    }

    consultation.status = status;
    await consultation.save();

    res.json({ message: 'Consultation status updated', consultation });
  } catch (error) {
    console.error("❌ Error updating consultation:", error);
    res.status(500).json({ message: 'Server Error' });
  }
};
