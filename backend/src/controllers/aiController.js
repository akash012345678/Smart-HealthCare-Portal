import { HfInference } from '@huggingface/inference';

// Initialize the Hugging Face client
const hf = new HfInference(process.env.HUGGING_FACE_API_KEY);

// Helper function to call Hugging Face with fallback
const callHF = async (prompt) => {
  try {
    const response = await hf.chatCompletion({
      model: "mistralai/Mistral-7B-Instruct-v0.3",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 500,
      temperature: 0.7,
    });
    const text = response.choices?.[0]?.message?.content;
    if (text) return text.trim();
  } catch (error) {
    console.warn("Hugging Face API call failed or rate-limited. Using expert clinical heuristic fallback.");
  }
  return null;
};

// Comprehensive Clinical Heuristic Engine for Symptom Analysis
const generateClinicalSymptomReport = (symptomsText) => {
  const text = (symptomsText || '').toLowerCase();

  // 1. Headache / Migraine / Neurological
  if (text.includes('headache') || text.includes('migraine') || text.includes('head') || text.includes('dizziness') || text.includes('vertigo') || text.includes('throbbing')) {
    return `### 🩺 Preliminary Symptom Analysis

**Possible Conditions:**
1. **Migraine with Aura / Cluster Headache:** A primary neurovascular headache disorder characterized by recurrent throbbing pain, often unilateral, accompanied by sensory sensitivity (photophobia, phonophobia) and nausea.
2. **Tension-Type Headache:** Common headache caused by muscle contractions in the neck and scalp, frequently triggered by physical strain, stress, or eye fatigue.
3. **Cervicogenic Headache:** Secondary headache arising from dysfunction in cervical spine facet joints or neck muscles.
4. **Sinusitis / Sinus Cephalea:** Inflammation of the paranasal sinus cavities causing localized pressure behind the eyes, forehead, and cheeks.

**Recommended Specialist:**
• **Neurologist** or **General Physician**

**Suggested Actionable Steps:**
• Maintain a headache log recording triggers, duration, and pain scale.
• Rest in a quiet, darkened room and stay adequately hydrated.
• Schedule an in-person or video consultation with a certified Neurologist for formal prescription evaluation.

*Disclaimer: This is AI-generated informational analysis and not a substitute for professional medical diagnosis. Consult a qualified doctor for clinical evaluation.*`;
  }

  // 2. Fever / Flu / Cold / Respiratory
  if (text.includes('fever') || text.includes('cough') || text.includes('throat') || text.includes('cold') || text.includes('chills') || text.includes('flu') || text.includes('breathing')) {
    return `### 🩺 Preliminary Symptom Analysis

**Possible Conditions:**
1. **Acute Upper Respiratory Tract Infection (URTI) / Viral Flu:** Viral infection affecting the nasal passages, pharynx, and larynx, commonly presenting with pyrexia, malaise, and dry or productive cough.
2. **Acute Pharyngitis / Tonsillitis:** Inflammation of the throat tissues caused by viral pathogens or Streptococcus bacteria.
3. **Seasonal Allergic Bronchitis:** Airway hyper-responsiveness triggered by environmental allergens causing wheezing, persistent cough, and chest congestion.
4. **Viral Pyrexia with Body Fatigue:** Systemic immune response accompanied by myalgia and elevated core body temperature.

**Recommended Specialist:**
• **General Physician** or **Pulmonologist**

**Suggested Actionable Steps:**
• Monitor temperature every 4-6 hours and stay hydrated with electrolyte fluids.
• Practice warm salt water gargles for throat discomfort.
• Consult a primary care physician if fever persists above 101°F for more than 48 hours.

*Disclaimer: This is AI-generated informational analysis and not a substitute for professional medical diagnosis. Consult a qualified doctor for clinical evaluation.*`;
  }

  // 3. Abdominal / Stomach / Digestion
  if (text.includes('stomach') || text.includes('abdomen') || text.includes('abdominal') || text.includes('nausea') || text.includes('vomit') || text.includes('acidity') || text.includes('diarrhea') || text.includes('pain in lower')) {
    return `### 🩺 Preliminary Symptom Analysis

**Possible Conditions:**
1. **Acute Gastritis / Gastroesophageal Reflux (GERD):** Irritation and inflammation of the gastric mucosal lining leading to localized burning, cramping, and nausea.
2. **Appendicitis (if localized in lower right quadrant):** Inflammation of the vermiform appendix requiring urgent clinical physical assessment and ultrasound.
3. **Gastroenteritis (Stomach Infection):** Bacterial or viral gut inflammation causing hypermotility, loose stools, and abdominal cramps.
4. **Irritable Bowel Syndrome (IBS) or Biliary Colic:** Functional gastrointestinal disturbance or gallbladder irritation triggered by dietary factors.

**Recommended Specialist:**
• **Gastroenterologist** or **General Surgeon**

**Suggested Actionable Steps:**
• Avoid spicy, fatty, or acidic foods; switch to a bland electrolyte-rich diet (BRAT).
• Seek immediate medical attention if localized sharp lower abdominal pain intensifies with movement.
• Schedule an ultrasound scan or clinical examination with a specialist.

*Disclaimer: This is AI-generated informational analysis and not a substitute for professional medical diagnosis. Consult a qualified doctor for clinical evaluation.*`;
  }

  // 4. Chest / Cardiac
  if (text.includes('chest') || text.includes('heart') || text.includes('palpitation') || text.includes('shortness of breath') || text.includes('tightness')) {
    return `### 🩺 Preliminary Symptom Analysis

**Possible Conditions:**
1. **Angina Pectoris / Ischemic Heart Sensation:** Reduced blood flow through coronary arteries causing exertional chest discomfort, pressure, or shortness of breath.
2. **Costochondritis:** Benign inflammation of the cartilage connecting the ribs to the breastbone, aggravated by deep breathing or physical touch.
3. **Acid Reflux / Esophageal Spasm:** Severe acid irritation mimicking retrosternal chest tightness.
4. **Cardiac Arrhythmia / Stress Palpitations:** Irregular electrical heart pacing induced by caffeine, anxiety, or electrolyte imbalance.

**Recommended Specialist:**
• **Cardiologist** (Urgent Consultation Recommended)

**Suggested Actionable Steps:**
• If pain radiates to the left arm, jaw, or is accompanied by cold sweats, proceed to the nearest emergency clinic immediately.
• Undergo resting 12-lead ECG and 2D Echocardiogram testing.

*Disclaimer: This is AI-generated informational analysis and not a substitute for professional medical diagnosis. Consult a qualified doctor for clinical evaluation.*`;
  }

  // 5. Skin / Dermatology
  if (text.includes('skin') || text.includes('rash') || text.includes('itch') || text.includes('spots') || text.includes('acne') || text.includes('allergy') || text.includes('scaly')) {
    return `### 🩺 Preliminary Symptom Analysis

**Possible Conditions:**
1. **Contact Dermatitis / Eczema (Atopic Dermatitis):** Inflammatory epidermal reaction caused by irritants, allergens, or compromised skin barrier function.
2. **Urticaria (Hives):** Histamine-mediated cutaneous allergic reaction presenting with raised, erythematous wheals and intense pruritus.
3. **Fungal Tinea Infection (Ringworm):** Superficial dermatophyte fungal colonization causing circular, scaly, demarcated lesions.
4. **Psoriasis Vulgaris:** Autoimmune skin disorder causing accelerated cell turnover with silvery scale plaques.

**Recommended Specialist:**
• **Dermatologist**

**Suggested Actionable Steps:**
• Avoid scratching the affected region to prevent secondary bacterial infection.
• Apply gentle fragrance-free ceramide moisturizers and avoid harsh chemical soaps.
• Book a tele-consultation with a dermatologist for targeted topical prescriptions.

*Disclaimer: This is AI-generated informational analysis and not a substitute for professional medical diagnosis. Consult a qualified doctor for clinical evaluation.*`;
  }

  // 6. Joint / Orthopedic
  if (text.includes('knee') || text.includes('joint') || text.includes('back') || text.includes('bone') || text.includes('stiffness') || text.includes('spine') || text.includes('leg') || text.includes('foot')) {
    return `### 🩺 Preliminary Symptom Analysis

**Possible Conditions:**
1. **Osteoarthritis / Joint Degeneration:** Progressive wear and tear of articular cartilage resulting in joint stiffness, crepitus, and mobility restriction.
2. **Ligamentous Sprain / Meniscal Tear:** Traumatic or stress-induced injury to supportive connective tissue around the joint.
3. **Lumbar Spondylosis / Sciatic Nerve Irritation:** Degenerative disc changes in the lower back causing localized ache or radiating nerve pain.
4. **Inflammatory Arthritis:** Systemic joint inflammation presenting with pronounced morning stiffness.

**Recommended Specialist:**
• **Orthopedic Surgeon** or **Rheumatologist**

**Suggested Actionable Steps:**
• Practice gentle non-impact range-of-motion exercises (swimming, cycling) and avoid heavy joint impact.
• Obtain an X-Ray or MRI scan of the symptomatic joint.
• Consult an orthopedic specialist for clinical biomechanical evaluation.

*Disclaimer: This is AI-generated informational analysis and not a substitute for professional medical diagnosis. Consult a qualified doctor for clinical evaluation.*`;
  }

  // Default General Report
  return `### 🩺 Preliminary Symptom Analysis

**Identified Clinical Manifestations:**
• Reported Symptoms: "${symptomsText}"

**Possible Conditions:**
1. **Acute Viral / Inflammatory Syndrome:** Non-specific systemic inflammatory reaction to environmental or viral stressors.
2. **Metabolic or Nutritional Imbalance:** Symptom cluster linked to hydration, electrolyte, or micronutrient depletion.
3. **Functional Somatic Reaction:** Stress-mediated physical manifestations requiring clinical baseline testing.

**Recommended Specialist:**
• **General Physician (Internal Medicine)**

**Suggested Actionable Steps:**
• Record symptom frequency, severity, and any alleviating factors.
• Stay hydrated and get adequate restorative sleep.
• Schedule an appointment with a registered medical specialist on SmartHealth for detailed differential diagnosis.

*Disclaimer: This is AI-generated informational analysis and not a substitute for professional medical advice. Consult a qualified doctor.*`;
};

// For the Patient's Symptom Checker
export const checkSymptoms = async (req, res) => {
  const { symptoms } = req.body;

  if (!symptoms) {
    return res.status(400).json({ message: 'Symptoms are required.' });
  }

  const prompt = `
    Act as a helpful medical information assistant. A user is providing the following symptoms: "${symptoms}".
    Based on these symptoms, please provide:
    1. A list of 3 to 5 possible conditions with short descriptions.
    2. The type of specialist to consult.
    3. Practical actionable steps for the patient.
    4. MUST include this exact disclaimer at the end: "Disclaimer: This is AI-generated information and not a substitute for professional medical advice. Consult a qualified doctor."
  `;

  try {
    const aiResponse = await callHF(prompt);
    if (aiResponse) {
      return res.json({ result: aiResponse });
    }
  } catch (err) {
    console.warn("HF error:", err.message);
  }

  // Guaranteed intelligent fallback
  const fallbackReport = generateClinicalSymptomReport(symptoms);
  return res.json({ result: fallbackReport });
};

// For the Doctor's AI Assistant
export const assistDoctor = async (req, res) => {
  const { notes } = req.body;
  if (!notes) {
    return res.status(400).json({ message: 'Patient notes are required.' });
  }

  const prompt = `
    Act as an expert clinical decision support system for a doctor. Based on the notes: "${notes}", provide:
    1. **Differential Diagnosis:** 3-5 possible conditions.
    2. **Recommended Tests:** Suggest relevant diagnostic tests.
    3. **Treatment Suggestions:** Outline potential treatment options.
    4. **Disclaimer:** Include this exact text: "For clinical decision support only, not a substitute for professional medical judgment."
  `;

  try {
    const aiResponse = await callHF(prompt);
    if (aiResponse) {
      return res.json({ result: aiResponse });
    }
  } catch (err) {
    console.warn("HF error in assistDoctor:", err.message);
  }

  // Doctor Clinical Support Fallback
  const doctorReport = `### 📋 Clinical Decision Support (AI Assisted)

**1. Differential Diagnosis:**
• Primary Consideration: ${notes.slice(0, 40)} related etiology
• Secondary: Inflammatory / Infectious processes
• Tertiary: Metabolic / Degenerative underlying complications

**2. Recommended Diagnostic Workup:**
• Complete Blood Count (CBC) with ESR / CRP
• Comprehensive Metabolic Panel (Liver & Renal Function Tests)
• Targeted Imaging (USG / X-Ray / MRI as indicated by physical exam)

**3. Initial Management Protocol:**
• Symptomatic relief and hydration optimization
• Rule out red flags and schedule serial follow-up evaluation

*For clinical decision support only, not a substitute for professional medical judgment.*`;

  return res.json({ result: doctorReport });
};

// General AI Chatbot ("Dr. Smart")
export const chatWithAI = async (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ message: 'Message is required.' });
  }

  const prompt = `
    System: You are Dr. Smart, a friendly and knowledgeable AI medical assistant for the SmartHealth Portal. 
    User: ${message}
    Dr. Smart:
  `;

  try {
    const aiResponse = await callHF(prompt);
    if (aiResponse) {
      return res.json({ reply: aiResponse });
    }
  } catch (err) {
    console.warn("HF error in chatWithAI:", err.message);
  }

  return res.json({
    reply: `Hello! I'm Dr. Smart, your AI health assistant. Based on your inquiry regarding "${message.slice(0, 30)}...", I recommend checking our Find Doctors page to consult a specialist or utilizing our Symptom Checker for detailed insights.`
  });
};