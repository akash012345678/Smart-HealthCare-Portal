import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';

dotenv.config();

const adminData = [
  {
    name: 'System Administrator',
    email: 'admin@smarthealth.com',
    password: 'AdminPassword123!',
    role: 'admin',
    mobileNumber: '9876543200',
    bio: 'Chief System Administrator for SmartHealth Medical Portal'
  }
];

const doctorsData = [
  {
    name: 'Dr. Arun Sharma',
    email: 'dr.arun@smarthealth.com',
    password: 'DoctorPassword123!',
    role: 'doctor',
    mobileNumber: '9876543211',
    specialty: 'Cardiologist',
    experience: 12,
    location: 'Chennai, Tamil Nadu',
    qualifications: 'MBBS, MD (Cardiology), DM',
    consultationFee: 800,
    profilePicture: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&auto=format&fit=crop&q=80',
    bio: 'Senior Cardiologist specializing in interventional cardiology and preventive cardiovascular care.',
    gender: 'Male',
    availability: [
      { day: 'Monday', time: '09:00 AM - 01:00 PM' },
      { day: 'Wednesday', time: '02:00 PM - 06:00 PM' },
      { day: 'Friday', time: '09:00 AM - 01:00 PM' }
    ]
  },
  {
    name: 'Dr. Priya Patel',
    email: 'dr.priya@smarthealth.com',
    password: 'DoctorPassword123!',
    role: 'doctor',
    mobileNumber: '9876543212',
    specialty: 'Dermatologist',
    experience: 9,
    location: 'Bangalore, Karnataka',
    qualifications: 'MBBS, MD (Dermatology & Venereology)',
    consultationFee: 650,
    profilePicture: 'https://images.unsplash.com/photo-1594824813571-638f0263619b?w=400&auto=format&fit=crop&q=80',
    bio: 'Expert Dermatologist focused on clinical skincare, acne management, and cosmetic dermatology.',
    gender: 'Female',
    availability: [
      { day: 'Tuesday', time: '10:00 AM - 02:00 PM' },
      { day: 'Thursday', time: '10:00 AM - 02:00 PM' },
      { day: 'Saturday', time: '02:00 PM - 05:00 PM' }
    ]
  },
  {
    name: 'Dr. Vikram Reddy',
    email: 'dr.vikram@smarthealth.com',
    password: 'DoctorPassword123!',
    role: 'doctor',
    mobileNumber: '9876543213',
    specialty: 'Orthopedic Surgeon',
    experience: 15,
    location: 'Hyderabad, Telangana',
    qualifications: 'MBBS, MS (Orthopedics), M.Ch',
    consultationFee: 900,
    profilePicture: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&auto=format&fit=crop&q=80',
    bio: 'Renowned Orthopedic Surgeon with expertise in joint replacement and sports injury rehabilitation.',
    gender: 'Male',
    availability: [
      { day: 'Monday', time: '01:00 PM - 05:00 PM' },
      { day: 'Wednesday', time: '09:00 AM - 01:00 PM' },
      { day: 'Friday', time: '02:00 PM - 06:00 PM' }
    ]
  },
  {
    name: 'Dr. Ananya Iyer',
    email: 'dr.ananya@smarthealth.com',
    password: 'DoctorPassword123!',
    role: 'doctor',
    mobileNumber: '9876543214',
    specialty: 'Pediatrician',
    experience: 8,
    location: 'Mumbai, Maharashtra',
    qualifications: 'MBBS, DCH, DNB (Pediatrics)',
    consultationFee: 600,
    profilePicture: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&auto=format&fit=crop&q=80',
    bio: 'Compassionate child specialist with focus on neonatal care, childhood nutrition, and immunizations.',
    gender: 'Female',
    availability: [
      { day: 'Monday', time: '10:00 AM - 02:00 PM' },
      { day: 'Tuesday', time: '10:00 AM - 02:00 PM' },
      { day: 'Thursday', time: '03:00 PM - 07:00 PM' }
    ]
  },
  {
    name: 'Dr. Rajesh Kumar',
    email: 'dr.rajesh@smarthealth.com',
    password: 'DoctorPassword123!',
    role: 'doctor',
    mobileNumber: '9876543215',
    specialty: 'Neurologist',
    experience: 14,
    location: 'New Delhi, Delhi',
    qualifications: 'MBBS, MD (General Medicine), DM (Neurology)',
    consultationFee: 1000,
    profilePicture: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&auto=format&fit=crop&q=80',
    bio: 'Leading Neurologist specializing in neuro-rehabilitation, migraine therapy, and stroke prevention.',
    gender: 'Male',
    availability: [
      { day: 'Tuesday', time: '09:00 AM - 01:00 PM' },
      { day: 'Thursday', time: '09:00 AM - 01:00 PM' },
      { day: 'Saturday', time: '10:00 AM - 02:00 PM' }
    ]
  }
];

const patientsData = [
  {
    name: 'Rahul Verma',
    email: 'rahul.verma@example.com',
    password: 'PatientPassword123!',
    role: 'patient',
    mobileNumber: '9876543221',
    gender: 'Male',
    bloodGroup: 'O+',
    dob: new Date('1996-05-14'),
    height: 175,
    weight: 72,
    bio: 'Software engineer who loves running and cycling.',
    emergencyContact: { name: 'Sunil Verma', phone: '9876543291' }
  },
  {
    name: 'Sneha Nair',
    email: 'sneha.nair@example.com',
    password: 'PatientPassword123!',
    role: 'patient',
    mobileNumber: '9876543222',
    gender: 'Female',
    bloodGroup: 'A+',
    dob: new Date('1999-08-22'),
    height: 162,
    weight: 55,
    bio: 'Graphic designer with seasonal allergy sensitivities.',
    emergencyContact: { name: 'Radha Nair', phone: '9876543292' }
  },
  {
    name: 'Amit Singh',
    email: 'amit.singh@example.com',
    password: 'PatientPassword123!',
    role: 'patient',
    mobileNumber: '9876543223',
    gender: 'Male',
    bloodGroup: 'B+',
    dob: new Date('1990-11-03'),
    height: 180,
    weight: 80,
    bio: 'Financial analyst tracking hypertension and fitness.',
    emergencyContact: { name: 'Pooja Singh', phone: '9876543293' }
  },
  {
    name: 'Pooja Hegde',
    email: 'pooja.hegde@example.com',
    password: 'PatientPassword123!',
    role: 'patient',
    mobileNumber: '9876543224',
    gender: 'Female',
    bloodGroup: 'AB+',
    dob: new Date('1995-02-18'),
    height: 165,
    weight: 58,
    bio: 'Marketing manager, regular yoga practitioner.',
    emergencyContact: { name: 'Ramesh Hegde', phone: '9876543294' }
  },
  {
    name: 'Karthik Sundaram',
    email: 'karthik.s@example.com',
    password: 'PatientPassword123!',
    role: 'patient',
    mobileNumber: '9876543225',
    gender: 'Male',
    bloodGroup: 'O-',
    dob: new Date('1984-07-29'),
    height: 170,
    weight: 76,
    bio: 'Product manager interested in cardiac wellness.',
    emergencyContact: { name: 'Meena Sundaram', phone: '9876543295' }
  },
  {
    name: 'Divya Menon',
    email: 'divya.menon@example.com',
    password: 'PatientPassword123!',
    role: 'patient',
    mobileNumber: '9876543226',
    gender: 'Female',
    bloodGroup: 'A-',
    dob: new Date('1993-10-12'),
    height: 158,
    weight: 52,
    bio: 'Teacher seeking routine dermatological consultations.',
    emergencyContact: { name: 'Gopal Menon', phone: '9876543296' }
  },
  {
    name: 'Manoj Tiwari',
    email: 'manoj.tiwari@example.com',
    password: 'PatientPassword123!',
    role: 'patient',
    mobileNumber: '9876543227',
    gender: 'Male',
    bloodGroup: 'B-',
    dob: new Date('1986-04-05'),
    height: 172,
    weight: 74,
    bio: 'Civil engineer focused on preventive health checkups.',
    emergencyContact: { name: 'Seema Tiwari', phone: '9876543297' }
  },
  {
    name: 'Ritu Desai',
    email: 'ritu.desai@example.com',
    password: 'PatientPassword123!',
    role: 'patient',
    mobileNumber: '9876543228',
    gender: 'Female',
    bloodGroup: 'O+',
    dob: new Date('1998-12-30'),
    height: 160,
    weight: 54,
    bio: 'Content creator monitoring nutrition and vitamin balance.',
    emergencyContact: { name: 'Kavita Desai', phone: '9876543298' }
  },
  {
    name: 'Siddharth Roy',
    email: 'siddharth.roy@example.com',
    password: 'PatientPassword123!',
    role: 'patient',
    mobileNumber: '9876543229',
    gender: 'Male',
    bloodGroup: 'AB-',
    dob: new Date('1979-09-17'),
    height: 178,
    weight: 82,
    bio: 'Business consultant managing joint health and diet.',
    emergencyContact: { name: 'Ananya Roy', phone: '9876543299' }
  },
  {
    name: 'Neha Gupta',
    email: 'neha.gupta@example.com',
    password: 'PatientPassword123!',
    role: 'patient',
    mobileNumber: '9876543230',
    gender: 'Female',
    bloodGroup: 'B+',
    dob: new Date('2001-03-25'),
    height: 164,
    weight: 56,
    bio: 'University student interested in general fitness and wellness.',
    emergencyContact: { name: 'Alok Gupta', phone: '9876543290' }
  }
];

const seedUsers = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
      throw new Error('MONGO_URI is not defined in .env');
    }

    console.log('Connecting to MongoDB...');
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB successfully.');

    const allData = [...adminData, ...doctorsData, ...patientsData];
    let insertedCount = 0;
    let updatedCount = 0;

    for (const item of allData) {
      const existing = await User.findOne({ email: item.email });
      if (existing) {
        // Update fields and set new password so password hashing triggers
        Object.assign(existing, item);
        existing.password = item.password; // Triggers pre('save') hash
        await existing.save();
        updatedCount++;
      } else {
        const newUser = new User(item);
        await newUser.save();
        insertedCount++;
      }
    }

    console.log(`\n✅ Seeding Complete: ${insertedCount} created, ${updatedCount} updated.`);
    console.log(`Total active seeded accounts: ${allData.length} (1 Admin, 5 Doctors, 10 Patients)`);

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error during user seeding:', error);
    process.exit(1);
  }
};

seedUsers();
