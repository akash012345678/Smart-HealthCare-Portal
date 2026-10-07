import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Medicine from '../models/Medicine.js';
import Surgery from '../models/Surgery.js';
import Consultation from '../models/Consultation.js';
import MedicalRecord from '../models/MedicalRecord.js';
import Review from '../models/Review.js';

dotenv.config();

/* =========================================================================
   1. USERS DATA (1 Admin, 5 Doctors, 10 Patients)
========================================================================= */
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
    profilePicture: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=500&auto=format&fit=crop&q=80',
    bio: 'Senior Cardiologist specializing in interventional cardiology, hypertension, and preventive cardiovascular wellness.',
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
    profilePicture: 'https://images.unsplash.com/photo-1594824813571-638f0263619b?w=500&auto=format&fit=crop&q=80',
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
    profilePicture: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=500&auto=format&fit=crop&q=80',
    bio: 'Renowned Orthopedic Surgeon with extensive expertise in joint replacements, arthroscopy, and sports trauma.',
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
    profilePicture: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500&auto=format&fit=crop&q=80',
    bio: 'Compassionate child health specialist with focus on neonatal care, childhood nutrition, and growth milestones.',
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
    profilePicture: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&auto=format&fit=crop&q=80',
    bio: 'Leading Neurologist specializing in neuro-rehabilitation, migraine management, and stroke prevention.',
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
    bio: 'Software engineer who loves marathon running and cycling.',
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
    bio: 'Graphic designer with seasonal dust allergy sensitivities.',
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
    bio: 'Financial analyst tracking cardiovascular fitness and blood pressure.',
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

/* =========================================================================
   2. MEDICINES DATA (15 Items)
========================================================================= */
const medicinesData = [
  {
    name: 'Augmentin 625 Duo Tablet',
    manufacturer: 'GlaxoSmithKline Pharmaceuticals',
    price: 204.50,
    stock: 120,
    category: 'Antibiotic',
    imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=80',
    description: 'Potent penicillin-type antibiotic used to treat bacterial infections of lungs, airways, ear, and urinary tract.',
    contains: 'Amoxicillin (500mg) + Clavulanic Acid (125mg)',
    sideEffects: 'Mild nausea, diarrhea, abdominal discomfort',
    usageInfo: 'Take with food to avoid gastrointestinal upset. Complete the full course as prescribed.'
  },
  {
    name: 'Dolo 650 Tablet',
    manufacturer: 'Micro Labs Ltd',
    price: 33.50,
    stock: 450,
    category: 'Pain Relief & Fever',
    imageUrl: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=500&auto=format&fit=crop&q=80',
    description: 'Fast-acting antipyretic and analgesic for fever reduction and mild-to-moderate pain management.',
    contains: 'Paracetamol / Acetaminophen (650mg)',
    sideEffects: 'Rare when taken within dosage; excessive dose may cause liver strain',
    usageInfo: '1 tablet every 6 to 8 hours as needed. Do not exceed 4000mg in 24 hours.'
  },
  {
    name: 'Pan 40 Tablet',
    manufacturer: 'Alkem Laboratories Ltd',
    price: 155.00,
    stock: 200,
    category: 'Gastrointestinal',
    imageUrl: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=500&auto=format&fit=crop&q=80',
    description: 'Proton pump inhibitor (PPI) that decreases stomach acid production for GERD, gastritis, and peptic ulcers.',
    contains: 'Pantoprazole (40mg)',
    sideEffects: 'Headache, dry mouth, occasional dizziness',
    usageInfo: 'Take one tablet in the morning 30 minutes before breakfast with a glass of water.'
  },
  {
    name: 'Telma 40 Tablet',
    manufacturer: 'Glenmark Pharmaceuticals',
    price: 220.00,
    stock: 150,
    category: 'Cardiovascular',
    imageUrl: 'https://images.unsplash.com/photo-1576071804486-b8bc22106dbf?w=500&auto=format&fit=crop&q=80',
    description: 'Angiotensin receptor blocker (ARB) used for management of hypertension and cardiovascular risk reduction.',
    contains: 'Telmisartan (40mg)',
    sideEffects: 'Dizziness, sinus pain, back pain',
    usageInfo: 'Take once daily at the same time each day, with or without food.'
  },
  {
    name: 'Glycomet-GP 1 Forte Tablet',
    manufacturer: 'USV Ltd',
    price: 185.00,
    stock: 180,
    category: 'Diabetes Care',
    imageUrl: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=500&auto=format&fit=crop&q=80',
    description: 'Dual anti-diabetic combination to maintain glycemic control in adult type 2 diabetes mellitus.',
    contains: 'Metformin (1000mg) + Glimepiride (1mg)',
    sideEffects: 'Hypoglycemia (low blood sugar), metallic taste, nausea',
    usageInfo: 'Take strictly with breakfast or the first main meal of the day.'
  },
  {
    name: 'Atorva 20 Tablet',
    manufacturer: 'Zydus Cadila',
    price: 245.00,
    stock: 160,
    category: 'Cardiovascular',
    imageUrl: 'https://images.unsplash.com/photo-1550572017-edd951aa8f72?w=500&auto=format&fit=crop&q=80',
    description: 'Statin lipid-lowering medication used to reduce LDL cholesterol and triglycerides in blood.',
    contains: 'Atorvastatin (20mg)',
    sideEffects: 'Muscle ache, joint pain, elevated liver enzymes',
    usageInfo: 'Take once daily at bedtime with water.'
  },
  {
    name: 'Montair-LC Tablet',
    manufacturer: 'Cipla Ltd',
    price: 198.00,
    stock: 220,
    category: 'Respiratory & Allergy',
    imageUrl: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=500&auto=format&fit=crop&q=80',
    description: 'Dual anti-allergic formulation used to treat allergic rhinitis, sneezing, runny nose, and asthma symptoms.',
    contains: 'Levocetirizine (5mg) + Montelukast (10mg)',
    sideEffects: 'Drowsiness, dry mouth, headache',
    usageInfo: 'Take once daily in the evening or before sleep.'
  },
  {
    name: 'Shelcal 500 Tablet',
    manufacturer: 'Torrent Pharmaceuticals',
    price: 131.00,
    stock: 300,
    category: 'Vitamins & Supplements',
    imageUrl: 'https://images.unsplash.com/photo-1550572017-4fcdbb59cc32?w=500&auto=format&fit=crop&q=80',
    description: 'Calcium and Vitamin D3 supplement for bone mineral density, osteopenia, and calcium deficiency.',
    contains: 'Calcium Carbonate (500mg) + Vitamin D3 / Cholecalciferol (250 IU)',
    sideEffects: 'Mild constipation, bloating',
    usageInfo: 'Take one tablet after lunch or dinner.'
  },
  {
    name: 'Becadexamin Softgel Capsule',
    manufacturer: 'GlaxoSmithKline Pharmaceuticals',
    price: 52.00,
    stock: 400,
    category: 'Vitamins & Supplements',
    imageUrl: 'https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?w=500&auto=format&fit=crop&q=80',
    description: 'Comprehensive multivitamin and multimineral capsule for daily vitality, immune support, and tissue recovery.',
    contains: 'Multivitamins A, B-Complex, C, D3, E + Zinc + Minerals',
    sideEffects: 'Mild stomach upset if taken empty stomach',
    usageInfo: 'One capsule daily after any main meal.'
  },
  {
    name: 'Azithral 500 Tablet',
    manufacturer: 'Alembic Pharmaceuticals',
    price: 125.00,
    stock: 95,
    category: 'Antibiotic',
    imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=80',
    description: 'Broad-spectrum macrolide antibiotic for throat infections, bronchitis, tonsillitis, and skin infections.',
    contains: 'Azithromycin (500mg)',
    sideEffects: 'Abdominal cramps, loose stools, nausea',
    usageInfo: 'Take once daily 1 hour before or 2 hours after meals for 3 to 5 days.'
  },
  {
    name: 'Allegra 120mg Tablet',
    manufacturer: 'Sanofi India Ltd',
    price: 218.00,
    stock: 140,
    category: 'Respiratory & Allergy',
    imageUrl: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=500&auto=format&fit=crop&q=80',
    description: 'Non-sedating antihistamine for rapid relief from seasonal allergies, hives, and itchy skin.',
    contains: 'Fexofenadine Hydrochloride (120mg)',
    sideEffects: 'Headache, minor drowsiness (rare)',
    usageInfo: 'Take one tablet daily with a full glass of water. Avoid fruit juice 1 hour before/after.'
  },
  {
    name: 'Volini Pain Relief Gel 50g',
    manufacturer: 'Sun Pharmaceutical Industries',
    price: 165.00,
    stock: 175,
    category: 'Pain Relief & Fever',
    imageUrl: 'https://images.unsplash.com/photo-1556760544-74068565f05c?w=500&auto=format&fit=crop&q=80',
    description: 'Scientifically proven topical analgesic gel for rapid relief from joint, neck, shoulder, and back pain.',
    contains: 'Diclofenac Diethylamine + Methyl Salicylate + Menthol + Linseed Oil',
    sideEffects: 'Mild skin redness or tingling at application site',
    usageInfo: 'Apply gently 3-4 times daily on the affected area without aggressive rubbing.'
  },
  {
    name: 'SkinLite Cream 25g',
    manufacturer: 'Zydus Liva',
    price: 260.00,
    stock: 80,
    category: 'Dermatology',
    imageUrl: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500&auto=format&fit=crop&q=80',
    description: 'Triple-combination topical cream for melasma, hyperpigmentation, and dark spots.',
    contains: 'Hydroquinone (2%) + Tretinoin (0.025%) + Mometasone Furoate (0.1%)',
    sideEffects: 'Skin peeling, mild burning, sun sensitivity',
    usageInfo: 'Apply a pea-sized amount only at night on clean skin. Use sunscreen during the day.'
  },
  {
    name: 'Liv 52 DS Tablet',
    manufacturer: 'The Himalaya Drug Company',
    price: 190.00,
    stock: 250,
    category: 'Gastrointestinal',
    imageUrl: 'https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?w=500&auto=format&fit=crop&q=80',
    description: 'Double-strength herbal hepatoprotective formulation supporting liver detoxification and metabolic health.',
    contains: 'Himsra (Capparis spinosa) + Kasani (Cichorium intybus)',
    sideEffects: 'None reported with recommended dosage',
    usageInfo: '1 to 2 tablets twice daily before meals.'
  },
  {
    name: 'Neurobion Forte Tablet',
    manufacturer: 'Procter & Gamble Health Ltd',
    price: 42.00,
    stock: 350,
    category: 'Vitamins & Supplements',
    imageUrl: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=500&auto=format&fit=crop&q=80',
    description: 'Vitamin B complex supplement specially formulated to nourish nerves and relieve tingling/numbness.',
    contains: 'Vitamin B1 (Thiamine) + B6 (Pyridoxine) + B12 (Cyanocobalamin)',
    sideEffects: 'Bright yellow urine (harmless B-vitamin effect)',
    usageInfo: 'One tablet daily after breakfast.'
  }
];

/* =========================================================================
   3. SURGERIES DATA (10 Items)
========================================================================= */
const surgeriesData = [
  {
    name: 'Cataract Surgery (Phacoemulsification)',
    description: 'Advanced stitch-less ultrasound procedure replacing cloudy natural lens with a premium intraocular lens (IOL).',
    ailments: ['Cloudy Vision', 'Blurry Sight', 'Halos Around Lights', 'Poor Night Vision'],
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Total Knee Replacement (Arthroplasty)',
    description: 'State-of-the-art robotic-assisted replacement of damaged knee joint surfaces with biocompatible metal and polyethylene implants.',
    ailments: ['Severe Osteoarthritis', 'Chronic Knee Pain', 'Stiffness & Loss of Mobility', 'Bowlegs Deformity'],
    image: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Laparoscopic Appendectomy',
    description: 'Minimally invasive keyhole surgical removal of an inflamed or infected appendix with quick 24-48h recovery.',
    ailments: ['Acute Appendicitis', 'Severe Lower Right Abdominal Pain', 'Nausea & Fever'],
    image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Laparoscopic Cholecystectomy (Gallbladder)',
    description: 'Gold-standard keyhole removal of gallbladder to treat recurring gallstones and chronic biliary colic.',
    ailments: ['Gallstones', 'Biliary Colic', 'Gallbladder Inflammation (Cholecystitis)'],
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Laparoscopic Hernia Repair',
    description: 'Advanced tension-free mesh reinforcement for inguinal, umbilical, and incisional abdominal hernias.',
    ailments: ['Inguinal Hernia', 'Umbilical Hernia', 'Abdominal Bulge', 'Groin Pain During Lifting'],
    image: 'https://images.unsplash.com/photo-1583912267670-6575ad472688?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Lasik Laser Eye Surgery',
    description: 'Bladeless femtosecond laser vision correction to permanently eliminate eyeglasses and contact lenses.',
    ailments: ['Myopia (Nearsightedness)', 'Hyperopia (Farsightedness)', 'Astigmatism'],
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'ACL Reconstruction (Arthroscopy)',
    description: 'Minimally invasive keyhole graft reconstruction of torn Anterior Cruciate Ligament for athletes and active individuals.',
    ailments: ['ACL Tear', 'Knee Instability', 'Sports Injury', 'Meniscus Damage'],
    image: 'https://images.unsplash.com/photo-1579684453423-f84349ef60b0?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Coronary Angioplasty & Stenting',
    description: 'Minimally invasive catheter procedure to open clogged heart arteries and place drug-eluting stents (DES).',
    ailments: ['Coronary Artery Disease', 'Angina (Chest Pain)', 'Post-Heart Attack Management'],
    image: 'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Total Hip Replacement (THR)',
    description: 'Modern ceramic-on-crosslinked-polyethylene joint replacement providing durable pain relief and natural gait.',
    ailments: ['Avascular Necrosis (AVN)', 'Hip Osteoarthritis', 'Fracture Neck of Femur'],
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Thyroidectomy (Total / Subtotal)',
    description: 'Precision surgical excision of thyroid gland for large goiters, multinodular cysts, or hyperthyroidism.',
    ailments: ['Thyroid Nodules', 'Multinodular Goiter', 'Hyperthyroidism', 'Thyroid Enlargement'],
    image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=600&auto=format&fit=crop&q=80'
  }
];

/* =========================================================================
   MASTER SEED FUNCTION
========================================================================= */
const seedAll = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) throw new Error('MONGO_URI is not defined in .env');

    console.log('🔄 Connecting to MongoDB...');
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB successfully.');

    /* -------------------------------------------------------------
       1. SEED USERS
    ------------------------------------------------------------- */
    console.log('\n👤 Seeding Users (Admin, Doctors, Patients)...');
    const allUsers = [...adminData, ...doctorsData, ...patientsData];
    const userMap = {};

    for (const item of allUsers) {
      let user = await User.findOne({ email: item.email });
      if (user) {
        Object.assign(user, item);
        user.password = item.password; // Triggers password hash pre-save
        await user.save();
      } else {
        user = new User(item);
        await user.save();
      }
      userMap[item.email] = user;
    }
    console.log(`✅ Saved ${allUsers.length} Users into DB.`);

    const docArun = userMap['dr.arun@smarthealth.com'];
    const docPriya = userMap['dr.priya@smarthealth.com'];
    const docVikram = userMap['dr.vikram@smarthealth.com'];
    const docAnanya = userMap['dr.ananya@smarthealth.com'];
    const docRajesh = userMap['dr.rajesh@smarthealth.com'];

    const patRahul = userMap['rahul.verma@example.com'];
    const patSneha = userMap['sneha.nair@example.com'];
    const patAmit = userMap['amit.singh@example.com'];
    const patPooja = userMap['pooja.hegde@example.com'];
    const patKarthik = userMap['karthik.s@example.com'];
    const patDivya = userMap['divya.menon@example.com'];
    const patManoj = userMap['manoj.tiwari@example.com'];
    const patRitu = userMap['ritu.desai@example.com'];
    const patSiddharth = userMap['siddharth.roy@example.com'];
    const patNeha = userMap['neha.gupta@example.com'];

    /* -------------------------------------------------------------
       2. SEED MEDICINES
    ------------------------------------------------------------- */
    console.log('\n💊 Seeding Medicines (15 items)...');
    for (const med of medicinesData) {
      await Medicine.findOneAndUpdate(
        { name: med.name },
        med,
        { upsert: true, new: true }
      );
    }
    console.log(`✅ Seeded ${medicinesData.length} Medicines.`);

    /* -------------------------------------------------------------
       3. SEED SURGERIES
    ------------------------------------------------------------- */
    console.log('\n🏥 Seeding Surgeries (10 items)...');
    const surgeryMap = {};
    for (const surg of surgeriesData) {
      const savedSurg = await Surgery.findOneAndUpdate(
        { name: surg.name },
        surg,
        { upsert: true, new: true }
      );
      surgeryMap[surg.name] = savedSurg;
    }
    console.log(`✅ Seeded ${surgeriesData.length} Surgeries.`);

    /* -------------------------------------------------------------
       4. SEED CONSULTATIONS / APPOINTMENTS (15 Items)
    ------------------------------------------------------------- */
    console.log('\n🗓️ Seeding Consultations & Bookings (15 items)...');
    const consultationsData = [
      // Completed Consultations
      {
        patient: patRahul._id,
        patientName: patRahul.name,
        contactNumber: patRahul.mobileNumber,
        age: 28,
        gender: 'Male',
        city: 'Chennai',
        advanceAmount: 500,
        doctor: docArun._id,
        appointmentDate: '2026-09-20',
        timeSlot: '09:00 AM',
        date: new Date('2026-09-20T09:00:00Z'),
        status: 'Completed',
        notes: 'Routine cardiovascular stress test assessment and ECG review.'
      },
      {
        patient: patSneha._id,
        patientName: patSneha.name,
        contactNumber: patSneha.mobileNumber,
        age: 25,
        gender: 'Female',
        city: 'Bangalore',
        advanceAmount: 400,
        doctor: docPriya._id,
        appointmentDate: '2026-09-21',
        timeSlot: '11:00 AM',
        date: new Date('2026-09-21T11:00:00Z'),
        status: 'Completed',
        notes: 'Clinical consultation for contact dermatitis and topical prescription.'
      },
      {
        patient: patAmit._id,
        patientName: patAmit.name,
        contactNumber: patAmit.mobileNumber,
        age: 34,
        gender: 'Male',
        city: 'Hyderabad',
        advanceAmount: 600,
        doctor: docVikram._id,
        surgery: surgeryMap['ACL Reconstruction (Arthroscopy)']?._id,
        appointmentDate: '2026-09-22',
        timeSlot: '02:00 PM',
        date: new Date('2026-09-22T14:00:00Z'),
        status: 'Completed',
        notes: 'Pre-operative evaluation for right knee ligament reconstruction.'
      },
      {
        patient: patPooja._id,
        patientName: patPooja.name,
        contactNumber: patPooja.mobileNumber,
        age: 29,
        gender: 'Female',
        city: 'Mumbai',
        advanceAmount: 400,
        doctor: docAnanya._id,
        appointmentDate: '2026-09-23',
        timeSlot: '10:30 AM',
        date: new Date('2026-09-23T10:30:00Z'),
        status: 'Completed',
        notes: 'Child developmental nutrition assessment and vaccination review.'
      },
      {
        patient: patKarthik._id,
        patientName: patKarthik.name,
        contactNumber: patKarthik.mobileNumber,
        age: 42,
        gender: 'Male',
        city: 'New Delhi',
        advanceAmount: 700,
        doctor: docRajesh._id,
        appointmentDate: '2026-09-24',
        timeSlot: '10:00 AM',
        date: new Date('2026-09-24T10:00:00Z'),
        status: 'Completed',
        notes: 'Neurological evaluation for chronic cluster headache management.'
      },

      // Confirmed / Upcoming Consultations
      {
        patient: patDivya._id,
        patientName: patDivya.name,
        contactNumber: patDivya.mobileNumber,
        age: 31,
        gender: 'Female',
        city: 'Bangalore',
        advanceAmount: 500,
        doctor: docPriya._id,
        appointmentDate: '2026-09-26',
        timeSlot: '10:00 AM',
        date: new Date('2026-09-26T10:00:00Z'),
        status: 'Confirmed',
        notes: 'Follow-up on skin barrier repair and acne marks.'
      },
      {
        patient: patManoj._id,
        patientName: patManoj.name,
        contactNumber: patManoj.mobileNumber,
        age: 38,
        gender: 'Male',
        city: 'Chennai',
        advanceAmount: 800,
        doctor: docArun._id,
        appointmentDate: '2026-09-27',
        timeSlot: '11:30 AM',
        date: new Date('2026-09-27T11:30:00Z'),
        status: 'Confirmed',
        notes: 'Blood pressure control optimization and lipid profile review.'
      },
      {
        patient: patRitu._id,
        patientName: patRitu.name,
        contactNumber: patRitu.mobileNumber,
        age: 26,
        gender: 'Female',
        city: 'Hyderabad',
        advanceAmount: 900,
        doctor: docVikram._id,
        surgery: surgeryMap['Total Knee Replacement (Arthroplasty)']?._id,
        appointmentDate: '2026-09-28',
        timeSlot: '03:00 PM',
        date: new Date('2026-09-28T15:00:00Z'),
        status: 'Confirmed',
        notes: 'Surgical planning and pre-anesthesia clearance for knee surgery.'
      },
      {
        patient: patSiddharth._id,
        patientName: patSiddharth.name,
        contactNumber: patSiddharth.mobileNumber,
        age: 45,
        gender: 'Male',
        city: 'New Delhi',
        advanceAmount: 1000,
        doctor: docRajesh._id,
        appointmentDate: '2026-09-29',
        timeSlot: '11:00 AM',
        date: new Date('2026-09-29T11:00:00Z'),
        status: 'Confirmed',
        notes: 'Follow-up consultation for vestibular migraine and vertigo.'
      },
      {
        patient: patNeha._id,
        patientName: patNeha.name,
        contactNumber: patNeha.mobileNumber,
        age: 23,
        gender: 'Female',
        city: 'Mumbai',
        advanceAmount: 500,
        doctor: docAnanya._id,
        appointmentDate: '2026-09-30',
        timeSlot: '04:00 PM',
        date: new Date('2026-09-30T16:00:00Z'),
        status: 'Confirmed',
        notes: 'Pediatric wellness consultation.'
      },

      // Pending Consultations
      {
        patient: patRahul._id,
        patientName: patRahul.name,
        contactNumber: patRahul.mobileNumber,
        age: 28,
        gender: 'Male',
        city: 'Hyderabad',
        advanceAmount: 600,
        doctor: docVikram._id,
        appointmentDate: '2026-10-01',
        timeSlot: '02:30 PM',
        date: new Date('2026-10-01T14:30:00Z'),
        status: 'Pending',
        notes: 'Ankle sprain post-marathon assessment.'
      },
      {
        patient: patSneha._id,
        patientName: patSneha.name,
        contactNumber: patSneha.mobileNumber,
        age: 25,
        gender: 'Female',
        city: 'Chennai',
        advanceAmount: 500,
        doctor: docArun._id,
        appointmentDate: '2026-10-02',
        timeSlot: '10:00 AM',
        date: new Date('2026-10-02T10:00:00Z'),
        status: 'Pending',
        notes: 'Holter monitor report interpretation.'
      },
      {
        patient: patAmit._id,
        patientName: patAmit.name,
        contactNumber: patAmit.mobileNumber,
        age: 34,
        gender: 'Male',
        city: 'Bangalore',
        advanceAmount: 500,
        doctor: docPriya._id,
        appointmentDate: '2026-10-03',
        timeSlot: '12:00 PM',
        date: new Date('2026-10-03T12:00:00Z'),
        status: 'Pending',
        notes: 'Scalp psoriasis evaluation.'
      },
      {
        patient: patPooja._id,
        patientName: patPooja.name,
        contactNumber: patPooja.mobileNumber,
        age: 29,
        gender: 'Female',
        city: 'New Delhi',
        advanceAmount: 800,
        doctor: docRajesh._id,
        appointmentDate: '2026-10-04',
        timeSlot: '01:00 PM',
        date: new Date('2026-10-04T13:00:00Z'),
        status: 'Pending',
        notes: 'Chronic sleep disruption and migraine trigger study.'
      },
      {
        patient: patKarthik._id,
        patientName: patKarthik.name,
        contactNumber: patKarthik.mobileNumber,
        age: 42,
        gender: 'Male',
        city: 'Mumbai',
        advanceAmount: 600,
        doctor: docAnanya._id,
        appointmentDate: '2026-10-05',
        timeSlot: '11:00 AM',
        date: new Date('2026-10-05T11:00:00Z'),
        status: 'Pending',
        notes: 'Adolescent growth checkup.'
      }
    ];

    const savedConsultations = [];
    for (const c of consultationsData) {
      let existing = await Consultation.findOne({
        patient: c.patient,
        doctor: c.doctor,
        appointmentDate: c.appointmentDate
      });

      if (existing) {
        Object.assign(existing, c);
        await existing.save();
        savedConsultations.push(existing);
      } else {
        const newC = new Consultation(c);
        await newC.save();
        savedConsultations.push(newC);
      }
    }
    console.log(`✅ Seeded ${savedConsultations.length} Consultations.`);

    /* -------------------------------------------------------------
       5. SEED MEDICAL RECORDS (10 Items)
    ------------------------------------------------------------- */
    console.log('\n📄 Seeding Medical Records (10 items)...');
    const medicalRecordsData = [
      {
        user: patRahul._id,
        title: 'Comprehensive Lipid & Cardiac Profile',
        fileUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=800&auto=format&fit=crop&q=80',
        status: 'Approved',
        createdAt: new Date('2026-09-18')
      },
      {
        user: patSneha._id,
        title: 'Skin Patch Allergy Test Report',
        fileUrl: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&auto=format&fit=crop&q=80',
        status: 'Approved',
        createdAt: new Date('2026-09-19')
      },
      {
        user: patAmit._id,
        title: 'MRI Right Knee Joint & Ligament Scan',
        fileUrl: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&auto=format&fit=crop&q=80',
        status: 'Approved',
        createdAt: new Date('2026-09-20')
      },
      {
        user: patPooja._id,
        title: 'Annual Blood Chemistry & HbA1c Report',
        fileUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=800&auto=format&fit=crop&q=80',
        status: 'Approved',
        createdAt: new Date('2026-09-21')
      },
      {
        user: patKarthik._id,
        title: 'Brain MRI & EEG Diagnostic Study',
        fileUrl: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&auto=format&fit=crop&q=80',
        status: 'Approved',
        createdAt: new Date('2026-09-22')
      },
      {
        user: patDivya._id,
        title: 'Thyroid Function Panel (T3, T4, TSH)',
        fileUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=800&auto=format&fit=crop&q=80',
        status: 'Pending',
        createdAt: new Date('2026-09-23')
      },
      {
        user: patManoj._id,
        title: 'Digital Chest X-Ray (PA View)',
        fileUrl: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&auto=format&fit=crop&q=80',
        status: 'Pending',
        createdAt: new Date('2026-09-24')
      },
      {
        user: patRitu._id,
        title: 'Vitamin D3 & B12 Micronutrient Assay',
        fileUrl: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&auto=format&fit=crop&q=80',
        status: 'Approved',
        createdAt: new Date('2026-09-24')
      },
      {
        user: patSiddharth._id,
        title: 'Lumbar Spine X-Ray & Bone Mineral Density',
        fileUrl: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&auto=format&fit=crop&q=80',
        status: 'Pending',
        createdAt: new Date('2026-09-25')
      },
      {
        user: patNeha._id,
        title: 'Complete Blood Count (CBC) with ESR',
        fileUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=800&auto=format&fit=crop&q=80',
        status: 'Approved',
        createdAt: new Date('2026-09-25')
      }
    ];

    for (const rec of medicalRecordsData) {
      await MedicalRecord.findOneAndUpdate(
        { user: rec.user, title: rec.title },
        rec,
        { upsert: true, new: true }
      );
    }
    console.log(`✅ Seeded ${medicalRecordsData.length} Medical Records.`);

    /* -------------------------------------------------------------
       6. SEED REVIEWS (10 Items)
    ------------------------------------------------------------- */
    console.log('\n⭐ Seeding Reviews & Ratings (10 items)...');
    const completedConsultations = savedConsultations.filter(c => c.status === 'Completed');

    const reviewsSample = [
      {
        rating: 5,
        comment: 'Dr. Arun Sharma is exceptional! He took time to explain my ECG and cardiac risk profile in complete detail. Highly reassuring experience.'
      },
      {
        rating: 5,
        comment: 'Dr. Priya solved my chronic skin irritation within 10 days of following her recommended regimen. Truly a brilliant dermatologist!'
      },
      {
        rating: 5,
        comment: 'Extremely thorough orthopedic evaluation by Dr. Vikram. Explained the knee reconstruction procedure clearly and made me feel very confident.'
      },
      {
        rating: 5,
        comment: 'Dr. Ananya is wonderful with children. Patient, gentle, and accurate in diagnosis. The SmartHealth video consultation was seamless!'
      },
      {
        rating: 5,
        comment: 'Dr. Rajesh is one of the top neurologists in India. His migraine management protocol drastically reduced my headache frequency.'
      }
    ];

    for (let i = 0; i < completedConsultations.length; i++) {
      const c = completedConsultations[i];
      const reviewInfo = reviewsSample[i % reviewsSample.length];

      await Review.findOneAndUpdate(
        { consultation: c._id },
        {
          doctor: c.doctor,
          patient: c.patient,
          consultation: c._id,
          rating: reviewInfo.rating,
          comment: reviewInfo.comment,
          createdAt: new Date(c.date.getTime() + 2 * 3600 * 1000)
        },
        { upsert: true, new: true }
      );
    }
    console.log(`✅ Seeded Reviews for all completed consultations.`);

    console.log('\n======================================================');
    console.log('🎉 ALL DATASETS HAVE BEEN SEEDED SUCCESSFULLY!');
    console.log(' - Users: 16 (1 Admin, 5 Doctors, 10 Patients)');
    console.log(` - Medicines: ${medicinesData.length} items`);
    console.log(` - Surgeries: ${surgeriesData.length} items`);
    console.log(` - Consultations: ${consultationsData.length} appointments`);
    console.log(` - Medical Records: ${medicalRecordsData.length} documents`);
    console.log(` - Reviews: ${completedConsultations.length} verified ratings`);
    console.log('======================================================\n');

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error during complete seeding:', error);
    process.exit(1);
  }
};

seedAll();
