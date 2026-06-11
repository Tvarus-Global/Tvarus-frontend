import { Hospital, Doctor, Treatment, BlogPost, Testimonial, MedicalPackage } from '@/types';

export const HOSPITALS: Hospital[] = [
  {
    id: '1',
    name: 'Apollo Hospitals',
    location: 'Greams Road, Chennai',
    image: 'https://my-company-dev-uploads.s3.ap-south-1.amazonaws.com/Apollo-Hospitals-Greams-Road,Chennai.webp',
    accreditations: ['JCI', 'NABH', 'NABL'],
    specialties: ['Cardiology', 'Oncology', 'Organ Transplants', 'Cardiac Sciences', 'Critical Care'],
    rating: 4.9,
    reviews: [
      { id: 'hr1-1', userName: 'John Stevens', userLocation: 'UK', rating: 5, comment: 'World-class care for my valve replacement. The international patient department was incredibly helpful and efficient.', date: 'Oct 2023', treatment: 'Valve Replacement' },
      { id: 'hr1-2', userName: 'Amina Yusuf', userLocation: 'Nigeria', rating: 4.5, comment: 'Good facilities and doctors. The food could be better for African palettes, but the medical care was top-notch.', date: 'Sep 2023', treatment: 'Oncology' },
      { id: 'hr1-3', userName: 'Michael Chen', userLocation: 'USA', rating: 5, comment: 'Came here for the Proton Therapy. The technology is amazing and the team is highly professional. Saved thousands of dollars.', date: 'Aug 2023', treatment: 'Proton Therapy' },
      { id: 'hr1-4', userName: 'Fatima Al-Sayed', userLocation: 'UAE', rating: 5, comment: 'Excellent service from start to finish. My father\'s transplant was a success. God bless the doctors.', date: 'July 2023', treatment: 'Liver Transplant' },
      { id: 'hr1-5', userName: 'David Miller', userLocation: 'Australia', rating: 4, comment: 'The surgery went well, but post-op communication could have been slightly better. Overall, a positive experience.', date: 'June 2023', treatment: 'Cardiac Sciences' }
    ],
    established: 1983,
    description: 'Apollo Hospitals Chennai is the flagship hospital of the Apollo Group. It has revolutionized healthcare in India by introducing the latest technologies and medical procedures. With over 60 departments handled by internationally trained doctors, it is a preferred destination for patients from over 120 countries.',
    infrastructure: [
      '600+ Beds',
      'Dedicated Robot-Assisted Surgery Suites',
      'Advanced Proton Cancer Centre',
      '24/7 International Patient Lounge',
      'Helipad for Air Ambulance'
    ]
  },
  {
    id: '2',
    name: 'Medanta - The Medicity',
    location: 'Gurugram, Haryana',
    image: 'https://my-company-dev-uploads.s3.ap-south-1.amazonaws.com/Medanta-Th-Medicity-Gurugram,Haryana.jpg',
    accreditations: ['JCI', 'NABH'],
    specialties: ['Neurology', 'Cardiology', 'Liver Transplant', 'Gastroenterology', 'Endocrine Surgery', 'Ayurveda & Wellness'],
    rating: 4.8,
    reviews: [
      { id: 'hr2-1', userName: 'Abdulrahman Al-Farsi', userLocation: 'Oman', rating: 5, comment: 'Dr. Trehan and his team are the best in the world. My heart surgery was flawless. The hospital feels like a five-star hotel.', date: 'Oct 2023', treatment: 'CABG' },
      { id: 'hr2-2', userName: 'Mary Johnson', userLocation: 'Canada', rating: 5, comment: 'My liver transplant journey was handled with utmost care and professionalism. The coordinators at Medanta are angels.', date: 'Sep 2023', treatment: 'Liver Transplant' },
      { id: 'hr2-3', userName: 'Chike Okoro', userLocation: 'Nigeria', rating: 4, comment: 'Good medical treatment for my neurological issue. The hospital is very big, sometimes it is difficult to navigate.', date: 'Aug 2023', treatment: 'Neurology' },
      { id: 'hr2-4', userName: 'Elena Petrova', userLocation: 'Russia', rating: 5, comment: 'Excellent care. The translators provided were very helpful. Highly recommend for any major surgery.', date: 'July 2023', treatment: 'Gastroenterology' },
      { id: 'hr2-5', userName: 'Peter Schmidt', userLocation: 'Germany', rating: 4.5, comment: 'The robotic surgery was a success. Very advanced technology. Post-op physiotherapy was also very good.', date: 'June 2023', treatment: 'Robotic Surgery' }
    ],
    established: 2009,
    description: 'Medanta is one of India\'s largest multi-super specialty institutes located in Gurugram. Founded by eminent cardiac surgeon, Dr. Naresh Trehan, the institution has been envisioned with the aim of bringing to India the highest standards of medical care along with clinical research, education and training.',
    infrastructure: [
      '1250 Beds',
      '37 Operation Theatres',
      'Cyberknife Robotic Radiosurgery',
      'Bi-Plane Cath Lab',
      'Telemedicine Centre',
      'Dedicated Ayurveda Centre'
    ]
  },
  {
    id: '3',
    name: 'Fortis Memorial Research Institute',
    location: 'Gurugram, Delhi NCR',
    image: 'https://my-company-dev-uploads.s3.ap-south-1.amazonaws.com/fortis-hospital-gurugram.jpg.webp',
    accreditations: ['JCI', 'NABH'],
    specialties: ['Oncology', 'Orthopedics', 'Robotic Surgery', 'Haematology', 'Medical Genetics'],
    rating: 4.7,
    reviews: [
      { id: 'hr3-1', userName: 'William Brown', userLocation: 'USA', rating: 5, comment: 'Dr. Ashok Rajgopal is a genius. My robotic knee replacement was a walk in the park. I was walking the next day!', date: 'Oct 2023', treatment: 'Knee Replacement' },
      { id: 'hr3-2', userName: ' Aisha Ibrahim', userLocation: 'Kenya', rating: 4.5, comment: 'The cancer treatment facilities are excellent. The staff is very caring and supportive through the difficult journey.', date: 'Sep 2023', treatment: 'Oncology' },
      { id: 'hr3-3', userName: 'Mohammed bin Saleh', userLocation: 'Saudi Arabia', rating: 5, comment: 'Top-class service for international patients. They handled everything from airport pickup to my hotel booking.', date: 'Aug 2023', treatment: 'Spine Surgery' },
      { id: 'hr3-4', userName: 'Isabella Rossi', userLocation: 'Italy', rating: 4, comment: 'The hospital is clean and modern. My surgery went well. Sometimes there was a language barrier with junior staff.', date: 'July 2023', treatment: 'Orthopedics' },
      { id: 'hr3-5', userName: 'Sophie Dubois', userLocation: 'France', rating: 5, comment: 'Came for a bone marrow transplant. The haematology team is incredible. Very grateful for their expertise.', date: 'June 2023', treatment: 'Haematology' }
    ],
    established: 1996,
    description: 'Fortis Memorial Research Institute (FMRI) is a multi-super specialty, quaternary care hospital with an enviable international faculty, reputed clinicians, including super-sub-specialists and speciality nurses, supported by cutting-edge technology.',
    infrastructure: [
      '1000 Beds',
      'Robotic Surgery (Da Vinci)',
      '3-Tesla MRI',
      'Comprehensive Cancer Centre',
      'Stem Cell Transplant Unit'
    ]
  },
  {
    id: '4',
    name: 'Kokilaben Dhirubhai Ambani Hospital',
    location: 'Andheri, Mumbai',
    image: 'https://my-company-dev-uploads.s3.ap-south-1.amazonaws.com/Kokilaben-Dhirubhai-Ambani-Hospital-Andheri,Mumbai.jpg',
    accreditations: ['JCI', 'NABH', 'CAP'],
    specialties: ['Rehabilitation', 'Cardiac Surgery', 'Neurology', 'Paediatrics', 'Emergency and Trauma'],
    rating: 4.9,
    reviews: [
      { id: 'hr4-1', userName: 'Liam Wilson', userLocation: 'Australia', rating: 5, comment: 'The pediatric cardiology department is outstanding. They saved my daughter\'s life. I cannot thank them enough.', date: 'Oct 2023', treatment: 'Paediatric Cardiac Surgery' },
      { id: 'hr4-2', userName: 'Fatima Ahmed', userLocation: 'Bahrain', rating: 5, comment: 'I had my robotic surgery here. The technology and the skill of the surgeons are on par with the best in the world.', date: 'Sep 2023', treatment: 'Robotic Surgery' },
      { id: 'hr4-3', userName: 'Daniel Kim', userLocation: 'South Korea', rating: 4.5, comment: 'Very efficient and professional. The full-time specialist system is a great advantage.', date: 'Aug 2023', treatment: 'Neurology' },
      { id: 'hr4-4', userName: 'Grace Williams', userLocation: 'UK', rating: 4, comment: 'Rehabilitation centre is excellent. Helped me recover much faster than expected after my surgery.', date: 'July 2023', treatment: 'Rehabilitation' },
      { id: 'hr4-5', userName: 'Omar Abdullah', userLocation: 'Qatar', rating: 5, comment: 'Trauma care team was very quick and professional when my brother had an accident. Highly recommended.', date: 'June 2023', treatment: 'Emergency and Trauma' }
    ],
    established: 2006,
    description: 'A social initiative of the Reliance Group, Kokilaben Dhirubhai Ambani Hospital is one of the most advanced tertiary care facilities in Western India. It is the only hospital in Mumbai with a Full Time Specialist System (FTSS) ensuring easy availability and dedicated consultants.',
    infrastructure: [
      '750 Beds',
      'Largest Critical Care Unit in Mumbai',
      'Advanced Centre for Robotic Surgery',
      'Level 1 Trauma Centre',
      'Sports Medicine Centre'
    ]
  },
  {
    id: '5',
    name: 'Max Super Speciality Hospital',
    location: 'Saket, New Delhi',
    image: 'https://my-company-dev-uploads.s3.ap-south-1.amazonaws.com/Max-Super-Speciality-Hospital-Saket,NewDelhi.webp',
    accreditations: ['NABH', 'ISO'],
    specialties: ['Aesthetic Surgery', 'Kidney Transplant', 'Cancer Care', 'Dermatology', 'Infertility'],
    rating: 4.6,
    reviews: [
      { id: 'hr5-1', userName: 'Ava Jones', userLocation: 'USA', rating: 5, comment: 'The kidney transplant was a success. The team at Max is extremely competent and caring.', date: 'Oct 2023', treatment: 'Kidney Transplant' },
      { id: 'hr5-2', userName: 'James Smith', userLocation: 'UK', rating: 4, comment: 'Good hospital for cancer care. The BrainSUITE technology is impressive.', date: 'Sep 2023', treatment: 'Cancer Care' },
      { id: 'hr5-3', userName: 'Priya Sharma', userLocation: 'Canada', rating: 5, comment: 'Came for IVF treatment. The doctors were very empathetic and the process was smooth. We are now expecting!', date: 'Aug 2023', treatment: 'Infertility' },
      { id: 'hr5-4', userName: 'Carlos Rodriguez', userLocation: 'Spain', rating: 4.5, comment: 'Aesthetic surgery results are fantastic. Very happy with the outcome.', date: 'July 2023', treatment: 'Aesthetic Surgery' },
      { id: 'hr5-5', userName: 'Lina Petrova', userLocation: 'Bulgaria', rating: 4, comment: 'Good dialysis unit. The staff are well-trained and friendly. Billing was transparent.', date: 'June 2023', treatment: 'Dialysis' }
    ],
    established: 2000,
    description: 'Max Super Speciality Hospital, Saket, is one of the premier names in the healthcare world. A unit of Devki Devi Foundation, it offers the advantage of integrated medical care in a multidisciplinary setting provided by a faculty of highly qualified doctors, nurses, and healthcare professionals.',
    infrastructure: [
      '500+ Beds',
      'Asia’s First BrainSUITE',
      'Novalis Tx Radiosurgery',
      'Specialized Dialysis Unit',
      'In-house Molecular Lab'
    ]
  },
  {
    id: '6',
    name: 'Artemis Hospital',
    location: 'Gurugram, Haryana',
    image: 'https://my-company-dev-uploads.s3.ap-south-1.amazonaws.com/Artemis-Hospital-Gurugram%2CHaryana.jpg',
    accreditations: ['JCI', 'NABH'],
    specialties: ['Orthopedics', 'Spine Surgery', 'ENT', 'General Surgery', 'Wellness'],
    rating: 4.7,
    reviews: [
      { id: 'hr6-1', userName: 'David Lee', userLocation: 'Singapore', rating: 5, comment: 'My spine surgery was a great success. I am now pain-free after years of suffering.', date: 'Oct 2023', treatment: 'Spine Surgery' },
      { id: 'hr6-2', userName: 'Anna Kowalski', userLocation: 'Poland', rating: 4, comment: 'Good hospital for orthopedics. The doctors are knowledgeable.', date: 'Sep 2023', treatment: 'Orthopedics' },
      { id: 'hr6-3', userName: 'Ben Carter', userLocation: 'New Zealand', rating: 5, comment: 'The wellness centre is a hidden gem. Great for post-op recovery.', date: 'Aug 2023', treatment: 'Wellness' },
      { id: 'hr6-4', userName: 'Maria Santos', userLocation: 'Brazil', rating: 4.5, comment: 'ENT department is very good. My sinus surgery went smoothly.', date: 'July 2023', treatment: 'ENT' },
      { id: 'hr6-5', userName: 'John Williams', userLocation: 'USA', rating: 5, comment: 'Excellent general surgery department. Minimally invasive procedure with quick recovery.', date: 'June 2023', treatment: 'General Surgery' }
    ],
    established: 2007,
    description: 'Artemis Hospital is the first JCI and NABH accredited hospital in Gurugram. Designed as one of the most advanced hospitals in India, Artemis provides a depth of expertise in the spectrum of advanced medical & surgical interventions, comprehensive mix of inpatient and outpatient services.',
    infrastructure: [
      '400+ Beds',
      'Image Guided Radiation Therapy (IGRT)',
      'HIFU Technology',
      'Endovascular Hybrid Operating Suite',
      'Wellness Centre'
    ]
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: 'd1',
    name: 'Dr. Naresh Trehan',
    specialty: 'Cardiovascular Surgeon',
    hospital: 'Medanta - The Medicity',
    hospitalId: '2',
    experience: 40,
    image: 'https://my-company-dev-uploads.s3.ap-south-1.amazonaws.com/Dr.Naresh-Trehan-Cardiovascular-Surgeon.jpg',
    qualifications: 'MBBS, Diplomate - American Board of Surgery',
    languages: ['English', 'Hindi'],
    bio: 'Dr. Naresh Trehan is a world-renowned cardiovascular and cardiothoracic surgeon. He is the Chairman and Managing Director of Medanta - The Medicity. He has performed over 48,000 open heart surgeries. He was the personal surgeon to the President of India and has received the Padma Bhushan and Padma Shri awards.',
    successRate: '99.6%',
    patientsTreated: 50000,
    availability: 'Mon - Fri (10:00 AM - 2:00 PM)',
    rating: 4.9,
    reviews: [
      { id: 'dr1-1', userName: 'Ahmed Al-Fayed', userLocation: 'UAE', rating: 5, comment: 'Dr. Trehan is a living legend. His confidence is reassuring and his skill is unmatched. My bypass surgery was a complete success.', date: 'Dec 2023', treatment: 'CABG' },
      { id: 'dr1-2', userName: 'Susan Miller', userLocation: 'USA', rating: 5, comment: 'He explained the complex procedure in simple terms and his team was fantastic. I felt safe and cared for throughout.', date: 'Nov 2023', treatment: 'Valve Replacement' },
      { id: 'dr1-3', userName: 'Chike Okoro', userLocation: 'Nigeria', rating: 4.5, comment: 'The best cardiac surgeon without a doubt. The wait times can be long, but it is worth it for his expertise.', date: 'Oct 2023', treatment: 'Complex Angioplasty' },
      { id: 'dr1-4', userName: 'Li Wei', userLocation: 'China', rating: 5, comment: 'My father received a second chance at life because of Dr. Trehan. We are forever grateful. His diagnosis was spot on.', date: 'Sep 2023', treatment: 'Heart Failure' },
      { id: 'dr1-5', userName: 'David Smith', userLocation: 'UK', rating: 4.8, comment: 'Professional, direct, and a master of his craft. The entire cardiac team at Medanta under his leadership is world-class.', date: 'Aug 2023', treatment: 'CABG' }
    ]
  },
  {
    id: 'd2',
    name: 'Dr. Ashok Rajgopal',
    specialty: 'Orthopedic Surgeon',
    hospital: 'Fortis Memorial Research Institute',
    hospitalId: '3',
    experience: 35,
    image: 'https://my-company-dev-uploads.s3.ap-south-1.amazonaws.com/dr-ashok-rajgopal.png',
    qualifications: 'MS - Orthopaedics, M.Ch - Orthopaedics',
    languages: ['English', 'Hindi', 'Punjabi'],
    bio: 'Dr. Ashok Rajgopal is a prolific orthopedic surgeon who has performed over 30,000 total knee replacement surgeries. He is known for his expertise in minimally invasive knee surgery and was the first in India to perform a bilateral procedure and a TKR using patient-specific instrumentation.',
    successRate: '99%',
    patientsTreated: 32000,
    availability: 'Mon, Wed, Fri (9:00 AM - 1:00 PM)',
    imageObjectPosition: 'top',
    rating: 4.9,
    reviews: [
      { id: 'dr2-1', userName: 'Sarah Jenkins', userLocation: 'UK', rating: 5, comment: 'Dr. Rajgopal gave me back my mobility. My robotic knee replacement was a game-changer. I was walking pain-free much sooner than expected.', date: 'Jan 2024', treatment: 'Robotic Knee Replacement' },
      { id: 'dr2-2', userName: 'Michael Johnson', userLocation: 'Canada', rating: 5, comment: 'An absolute genius in his field. He performed bilateral knee replacement on me and the results are phenomenal.', date: 'Dec 2023', treatment: 'Bilateral TKR' },
      { id: 'dr2-3', userName: 'Fatima Al-Sayed', userLocation: 'Qatar', rating: 5, comment: 'He is very busy, but his expertise is worth the wait. My hip replacement surgery went perfectly.', date: 'Nov 2023', treatment: 'Hip Replacement' },
      { id: 'dr2-4', userName: 'John Appleseed', userLocation: 'USA', rating: 4.5, comment: 'The surgery itself was flawless. Post-op follow-up with his junior team could be more streamlined, but the final outcome is excellent.', date: 'Oct 2023', treatment: 'Knee Arthroscopy' },
      { id: 'dr2-5', userName: 'Amina Yusuf', userLocation: 'Kenya', rating: 5, comment: 'He is a true professional. Explained the procedure clearly and patiently answered all our questions. Highly recommended.', date: 'Sep 2023', treatment: 'TKR' }
    ]
  },
  {
    id: 'd3',
    name: 'Dr. Sandeep Vaishya',
    specialty: 'Neurosurgeon',
    hospital: 'Fortis Memorial Research Institute',
    hospitalId: '3',
    experience: 25,
    image: 'https://my-company-dev-uploads.s3.ap-south-1.amazonaws.com/dr-sandeep-vaishya-566.jpg',
    qualifications: 'MBBS, MS - General Surgery, MCh - Neuro Surgery',
    languages: ['English', 'Hindi'],
    bio: 'Dr. Sandeep Vaishya is a renowned Neurosurgeon in India with more than 22 years of experience in the field. He is an expert in Intracranial Brain Tumor Surgery, Deep Brain Stimulation Surgery, Skull Base Surgery, and Gamma Knife Surgery.',
    successRate: '97%',
    patientsTreated: 15000,
    availability: 'Tue, Thu (11:00 AM - 4:00 PM)',
    rating: 4.8,
    reviews: [
      { id: 'dr3-1', userName: 'William Brown', userLocation: 'Australia', rating: 5, comment: 'Dr. Vaishya is a brilliant surgeon. He performed my brain tumor surgery with incredible precision. I am so grateful for his skill.', date: 'Dec 2023', treatment: 'Brain Tumor Surgery' },
      { id: 'dr3-2', userName: 'Mohammed bin Saleh', userLocation: 'Saudi Arabia', rating: 5, comment: 'His expertise in Gamma Knife is unparalleled. The procedure was non-invasive and my recovery was quick.', date: 'Nov 2023', treatment: 'Gamma Knife Surgery' },
      { id: 'dr3-3', userName: 'Elena Petrova', userLocation: 'Russia', rating: 4.5, comment: 'A very skilled and knowledgeable doctor. He is a man of few words, but his work speaks for itself.', date: 'Oct 2023', treatment: 'Spine Surgery' },
      { id: 'dr3-4', userName: 'Daniel Kim', userLocation: 'South Korea', rating: 5, comment: 'Came for Deep Brain Stimulation surgery for my father. The results have been life-changing. Thank you, doctor.', date: 'Sep 2023', treatment: 'DBS' },
      { id: 'dr3-5', userName: 'Isabella Rossi', userLocation: 'Italy', rating: 4.5, comment: 'The hospital facilities are top-notch and Dr. Vaishya is a master surgeon. The international patient desk was also very helpful.', date: 'Aug 2023', treatment: 'Brachial Plexus Surgery' }
    ]
  },
  {
    id: 'd4',
    name: 'Dr. Arvinder Singh Soin',
    specialty: 'Liver Transplant Surgeon',
    hospital: 'Medanta - The Medicity',
    hospitalId: '2',
    experience: 30,
    image: 'https://my-company-dev-uploads.s3.ap-south-1.amazonaws.com/dr-arvinder-singh-soin.png',
    qualifications: 'MBBS, MS, FRCS',
    languages: ['English', 'Hindi'],
    bio: 'Dr. A.S. Soin is a pioneer in the field of liver transplantation in India. He has performed over 2,500 living donor liver transplants, the highest in India and the second highest in the world. He leads India’s largest and most successful liver transplant program.',
    successRate: '95%',
    patientsTreated: 3000,
    availability: 'Mon - Sat (By Appointment)',
    imageObjectPosition: 'top',
    rating: 5.0,
    reviews: [
      { id: 'dr4-1', userName: 'Mary Johnson', userLocation: 'Canada', rating: 5, comment: 'Dr. Soin and his team are angels on earth. They saved my life with a successful liver transplant. Their post-op care is just as amazing as the surgery itself.', date: 'Jan 2024', treatment: 'Liver Transplant' },
      { id: 'dr4-2', userName: 'Abdulrahman Al-Farsi', userLocation: 'Oman', rating: 5, comment: 'The best liver transplant surgeon in the world. His team is incredibly organized and supportive. My donor and I were both in safe hands.', date: 'Dec 2023', treatment: 'LDLT' },
      { id: 'dr4-3', userName: 'Ben Carter', userLocation: 'New Zealand', rating: 5, comment: 'From the first consultation to the final discharge, the professionalism was outstanding. Dr. Soin is a true leader in his field.', date: 'Nov 2023', treatment: 'Liver Transplant' },
      { id: 'dr4-4', userName: 'Aisha Ibrahim', userLocation: 'Kenya', rating: 5, comment: 'We travelled from Kenya with little hope, but Dr. Soin gave our family a miracle. God bless him and his entire team.', date: 'Oct 2023', treatment: 'Liver Transplant' },
      { id: 'dr4-5', userName: 'Liam Wilson', userLocation: 'Australia', rating: 5, comment: 'Words cannot express our gratitude. The surgical outcome was perfect, and the level of care was beyond our expectations.', date: 'Sep 2023', treatment: 'Liver Transplant' }
    ]
  },
  {
    id: 'd5',
    name: 'Dr. Subhash Gupta',
    specialty: 'Liver Transplant & Hepatobiliary',
    hospital: 'Max Super Speciality Hospital',
    hospitalId: '5',
    experience: 30,
    image: 'https://my-company-dev-uploads.s3.ap-south-1.amazonaws.com/Dr.-Subhash-Gupta-Liver-Transplant-&-Hepatobiliary.jpg',
    qualifications: 'MBBS, MS, FRCS (Edin)',
    languages: ['English', 'Hindi'],
    bio: 'Dr. Subhash Gupta is the Chairman of the Max Centre for Liver and Biliary Sciences. He has pioneered the development of Living Donor Liver Transplant (LDLT) in India and has been instrumental in training many surgeons in this complex specialty.',
    successRate: '94%',
    patientsTreated: 2800,
    availability: 'Mon - Fri (10:00 AM - 5:00 PM)',
    rating: 4.9,
    reviews: [
      { id: 'dr5-1', userName: 'Ava Jones', userLocation: 'USA', rating: 5, comment: 'Dr. Gupta is a very calm and experienced surgeon. He made us feel very comfortable throughout the complex transplant process.', date: 'Jan 2024', treatment: 'Liver Transplant' },
      { id: 'dr5-2', userName: 'Omar Abdullah', userLocation: 'Qatar', rating: 5, comment: 'His attention to detail is remarkable. My surgery for liver cancer was successful, and his team provided excellent follow-up.', date: 'Dec 2023', treatment: 'Hepatobiliary Surgery' },
      { id: 'dr5-3', userName: 'Grace Williams', userLocation: 'UK', rating: 4.5, comment: 'A top surgeon. The hospital staff at Max Saket are very professional. The whole process was handled smoothly.', date: 'Nov 2023', treatment: 'LDLT' },
      { id: 'dr5-4', userName: 'Peter Schmidt', userLocation: 'Germany', rating: 5, comment: 'Very happy with the outcome of my father\'s surgery. Dr. Gupta is a world-class doctor with a fantastic team.', date: 'Oct 2023', treatment: 'Liver Transplant' },
      { id: 'dr5-5', userName: 'Maria Santos', userLocation: 'Brazil', rating: 4.8, comment: 'He is very direct and clear in his communication, which we appreciated. The surgery was a success.', date: 'Sep 2023', treatment: 'Liver Transplant' }
    ]
  },
  {
    id: 'd6',
    name: 'Dr. Yugal Kishore Mishra',
    specialty: 'Cardiac Sciences',
    hospital: 'Apollo Hospitals',
    hospitalId: '1',
    experience: 30,
    image: 'https://my-company-dev-uploads.s3.ap-south-1.amazonaws.com/Dr.-Yugal-Kishore-Mishra-Cardiac-Sciences.jpg',
    qualifications: 'MBBS, MS, PhD - Cardiovascular Surgery',
    languages: ['English', 'Hindi', 'Russian'],
    bio: 'Dr. Yugal Kishore Mishra is a highly acclaimed Cardiac Surgeon with expertise in Minimally Invasive Cardiac Surgery and Robotic Cardiac Surgery. He has performed more than 19,000 open heart surgeries and over 1,000 robotic cardiac surgeries.',
    successRate: '99%',
    patientsTreated: 20000,
    availability: 'Mon - Sat (9:00 AM - 2:00 PM)',
    rating: 4.8,
    reviews: [
      { id: 'dr6-1', userName: 'Anna Kowalski', userLocation: 'Poland', rating: 5, comment: 'Dr. Mishra\'s expertise in robotic cardiac surgery is amazing. My recovery was incredibly fast with minimal scarring.', date: 'Jan 2024', treatment: 'Robotic CABG' },
      { id: 'dr6-2', userName: 'James Smith', userLocation: 'UK', rating: 5, comment: 'He is a very skilled and confident surgeon. His team at Apollo Chennai is excellent and very professional.', date: 'Dec 2023', treatment: 'Minimally Invasive CABG' },
      { id: 'dr6-3', userName: 'Lina Petrova', userLocation: 'Bulgaria', rating: 4.5, comment: 'The surgery went well and the results are good. The hospital is very busy, so be prepared for some waiting.', date: 'Nov 2023', treatment: 'Valve Repair' },
      { id: 'dr6-4', userName: 'Carlos Rodriguez', userLocation: 'Spain', rating: 5, comment: 'His ability to speak multiple languages was a great help. He explained everything perfectly and the surgery was a success.', date: 'Oct 2023', treatment: 'CABG' },
      { id: 'dr6-5', userName: 'Sophie Dubois', userLocation: 'France', rating: 4.5, comment: 'Excellent surgeon. The international patient care team at Apollo was also fantastic in coordinating everything.', date: 'Sep 2023', treatment: 'Aortic Aneurysm' }
    ]
  }
];

export const TREATMENTS: Treatment[] = [
  {
    id: 't1',
    name: 'Coronary Artery Bypass Grafting (CABG)',
    category: 'Cardiac Sciences',
    description: 'Surgical procedure to restore normal blood flow to an obstructed coronary artery.',
    longDescription: 'Coronary Artery Bypass Grafting (CABG) is a surgical procedure used to treat coronary artery disease. It diverts blood around narrowed or clogged parts of the major arteries to improve blood flow and oxygen supply to the heart. In India, this procedure is performed by globally renowned cardiac surgeons using both traditional and minimally invasive "beating heart" techniques.',
    recoveryTime: '6-8 weeks',
    inpatientDuration: '7-10 days',
    successRate: '98%',
    relatedSpecialties: ['Cardiology', 'Cardiac Sciences'],
    faqs: [
      {
        question: 'How long do I need to stay in India?',
        answer: 'Typically, patients are advised to stay for about 3 weeks. This includes 7-10 days in the hospital and another 10-14 days for post-operative recovery and follow-up before flying back.'
      },
      {
        question: 'Is "Beating Heart" surgery available?',
        answer: 'Yes, most top Indian hospitals specialize in Off-Pump Coronary Artery Bypass (OPCAB), which is performed on a beating heart, often leading to faster recovery.'
      },
      {
        question: 'Can I combine this with Wellness/AYUSH therapies?',
        answer: 'Yes, we strongly recommend our Post-Op Cardiac Rehab package which includes mild Yoga and Ayurvedic diet planning to accelerate recovery and reduce stress.'
      }
    ]
  },
  {
    id: 't2',
    name: 'Total Knee Replacement',
    category: 'Orthopedics',
    description: 'Surgery to replace the weight-bearing surfaces of the knee joint to relieve pain and disability.',
    longDescription: 'Total Knee Replacement (TKR) involves removing damaged cartilage and bone from the knee joint and replacing them with man-made prosthetics. Indian hospitals use advanced computer-navigation and robotic-assisted techniques to ensure precise implant alignment and longevity.',
    recoveryTime: '3-6 months',
    inpatientDuration: '4-5 days',
    successRate: '95%',
    relatedSpecialties: ['Orthopedics'],
    faqs: [
      {
        question: 'When can I walk after surgery?',
        answer: 'Most patients take their first steps with support within 24 hours of surgery.'
      },
      {
        question: 'Are bilateral knee replacements done in one sitting?',
        answer: 'Yes, if the patient is medically fit, both knees can be replaced in a single surgery session to reduce overall recovery time.'
      },
      {
        question: 'Is physiotherapy included?',
        answer: 'Basic physiotherapy starts in the hospital. We also offer extended "Physio & Wellness" packages that include Ayurvedic oil therapies to strengthen the joints post-surgery.'
      }
    ]
  },
  {
    id: 't3',
    name: 'Liver Transplant',
    category: 'Transplants',
    description: 'Surgery to remove a diseased liver and replace it with a healthy liver from a donor.',
    longDescription: 'India is a global leader in Living Donor Liver Transplants (LDLT). The procedure involves replacing a failing liver with a portion of a healthy liver from a living donor (usually a relative). High success rates are attributed to experienced teams and dedicated post-transplant ICUs.',
    recoveryTime: '3-6 months',
    inpatientDuration: '14-21 days',
    successRate: '90-95%',
    relatedSpecialties: ['Liver Transplant', 'Gastroenterology', 'Hepatobiliary Sciences'],
    faqs: [
      {
        question: 'What are the legal requirements for a donor?',
        answer: 'The donor must be a close relative (spouse, parent, sibling, child) and must pass strict medical and legal clearance by the hospital authorization committee.'
      }
    ]
  },
  {
    id: 't4',
    name: 'IVF Cycle',
    category: 'Infertility Medicine',
    description: 'In vitro fertilization is a process of fertilisation where an egg is combined with sperm outside the body.',
    longDescription: 'In Vitro Fertilization (IVF) in India offers advanced reproductive technologies including ICSI, Laser Assisted Hatching, and Pre-implantation Genetic Testing (PGT). Clinics adhere to strict ethical guidelines and offer high success rates at affordable prices.',
    recoveryTime: '2-3 weeks',
    inpatientDuration: 'Day care',
    successRate: '50-70% per cycle',
    relatedSpecialties: ['Infertility', 'Gynaecology'],
    faqs: [
      {
        question: 'How long does one cycle take?',
        answer: 'A typical IVF cycle takes about 3 to 4 weeks from the start of ovarian stimulation to the embryo transfer.'
      }
    ]
  },
  {
    id: 't5',
    name: 'Dental Implants (Full Mouth)',
    category: 'Dental Science',
    description: 'Comprehensive restoration of all teeth using dental implants.',
    longDescription: 'Full mouth rehabilitation using dental implants (like All-on-4 or All-on-6) provides a permanent solution for missing teeth. Indian dental clinics use top-tier Swiss and US/German implant brands (Nobel Biocare, Straumann) at a fraction of the global cost.',
    recoveryTime: '3-6 months',
    inpatientDuration: 'Outpatient',
    successRate: '98%',
    relatedSpecialties: ['Dental Science', 'Maxillofacial Surgery'],
    faqs: [
      {
        question: 'How many visits are required?',
        answer: 'Typically two visits are required. The first for placing implants (3-5 days stay) and the second after 3-6 months for fixing the permanent crowns (5-7 days stay).'
      }
    ]
  },
  {
    id: 't6',
    name: 'Laparoscopic Gallbladder Removal',
    category: 'General Surgery',
    description: 'Minimally invasive surgery to remove the gallbladder.',
    longDescription: 'Laparoscopic Cholecystectomy is a common procedure for treating gallstones. It involves making tiny incisions in the abdomen to remove the gallbladder. The benefits include minimal scarring, less pain, and a quick return to normal activities.',
    recoveryTime: '1-2 weeks',
    inpatientDuration: '2 days',
    successRate: '99%',
    relatedSpecialties: ['General Surgery', 'Gastroenterology'],
    faqs: [
      {
        question: 'Are there dietary restrictions after surgery?',
        answer: 'You may need to avoid very fatty foods for a few weeks, but most patients return to a normal diet quickly as the liver adapts.'
      }
    ]
  },
  {
    id: 't7',
    name: 'Hair Transplant (FUE)',
    category: 'Dermatology',
    description: 'Restoration of hair using Follicular Unit Extraction technique.',
    longDescription: 'Follicular Unit Extraction (FUE) is a minimally invasive hair transplant technique where individual hair follicles are extracted from the donor area and implanted into the balding area. It leaves no linear scars and offers natural-looking results.',
    recoveryTime: '7 days',
    inpatientDuration: 'Day care',
    successRate: '95% graft survival',
    relatedSpecialties: ['Dermatology', 'Aesthetic Surgery'],
    faqs: [
      {
        question: 'Is the procedure painful?',
        answer: 'The procedure is performed under local anesthesia, so you will not feel pain during the surgery. Mild discomfort post-op is manageable with medication.'
      }
    ]
  },
  {
    id: 't8',
    name: 'Cochlear Implant',
    category: 'ENT',
    description: 'Electronic device that restores hearing to the deaf.',
    longDescription: 'A cochlear implant is a small electronic device that electrically stimulates the cochlear nerve (nerve for hearing). It has external and internal parts. The procedure is standard for children born deaf or adults with severe hearing loss.',
    recoveryTime: '4 weeks',
    inpatientDuration: '2-3 days',
    successRate: 'Variable based on case',
    relatedSpecialties: ['ENT'],
    faqs: [
      {
        question: 'Does the cost include the device?',
        answer: 'Yes, the package typically includes the cost of the implant device (which is a significant portion of the total cost), surgery, and initial mapping.'
      }
    ]
  },
  {
    id: 't9',
    name: 'Kidney Transplant',
    category: 'Nephrology',
    description: 'Organ transplant of a kidney into a patient with end-stage kidney disease.',
    longDescription: 'Kidney transplantation in India is highly regulated and successful. Minimally invasive robotic-assisted kidney transplants are also available, reducing recovery time for the donor and recipient.',
    recoveryTime: '3 months',
    inpatientDuration: '10-15 days',
    successRate: '95%',
    relatedSpecialties: ['Nephrology', 'Urology', 'Organ Transplants'],
    faqs: [
      {
        question: 'Can I buy a kidney in India?',
        answer: 'No. Organ trading is illegal. You must bring a related donor (living donor) who will be vetted by the government authorization committee.'
      }
    ]
  },
  {
    id: 't10',
    name: 'Whipple Procedure',
    category: 'Gastroenterology',
    description: 'Complex surgery to remove the head of the pancreas.',
    longDescription: 'The Whipple procedure (pancreaticoduodenectomy) is a complex operation to remove the head of the pancreas, the first part of the small intestine (duodenum), the gallbladder and the bile duct. It is used to treat tumors and other disorders of the pancreas.',
    recoveryTime: '2 months',
    inpatientDuration: '10-14 days',
    successRate: 'High in specialized centers',
    relatedSpecialties: ['Gastroenterology', 'Oncology', 'General Surgery'],
    faqs: [
      {
        question: 'Is this a major surgery?',
        answer: 'Yes, it is considered one of the most complex general surgeries. It requires a highly skilled team and good post-operative ICU care.'
      }
    ]
  },
  {
    id: 't11',
    name: 'Ayurvedic Panchakarma Detox',
    category: 'Wellness & Recovery',
    description: 'Ancient Ayurvedic detoxification procedure to rejuvenate body and mind.',
    longDescription: 'Panchakarma is the ultimate mind-body healing experience for detoxifying the body, strengthening the immune system, and restoring balance and well-being. It is highly recommended as a post-operative recovery therapy to eliminate toxins from medication.',
    recoveryTime: '7-21 days',
    inpatientDuration: '7-21 days (Resort stay)',
    successRate: '100% Rejuvenation',
    relatedSpecialties: ['Ayurveda', 'Wellness', 'Rehabilitation'],
    faqs: [
      {
        question: 'Is this suitable after surgery?',
        answer: 'Yes, specialized Panchakarma modules are designed for post-surgery recovery, focusing on gentle therapies and immunity boosting.'
      },
      {
        question: 'Where is this performed?',
        answer: 'We partner with premium NABH accredited AYUSH centers and wellness resorts in Kerala and Himalayas.'
      }
    ]
  }
];

export const PACKAGES: MedicalPackage[] = [
  {
    id: 'p1',
    treatmentId: 't1', // CABG
    hospitalId: '2', // Medanta
    name: 'Premium Cardiac Care',
    duration: '14 Days',
    price: 15000,
    inclusions: [
      'Off-pump CABG Surgery',
      '10 Days Private Suite Stay',
      'Luxury Airport Transfers',
      'Dedicated Case Manager',
      'Post-op Cardiac Rehab Session',
      'Companion Stay & Meals'
    ],
    addOns: ['3-Day Gentle Yoga & Meditation', 'Ayurvedic Diet Consultation'],
    doctorIds: ['d1'] // Dr. Trehan
  },
  {
    id: 'p2',
    treatmentId: 't1', // CABG
    hospitalId: '1', // Apollo
    name: 'Standard Heart Surgery',
    duration: '12 Days',
    price: 10000,
    inclusions: [
      'CABG Surgery',
      '7 Days Private Room Stay',
      'Airport Pick-up & Drop',
      'Pre-op Investigations',
      'Standard Nursing Care',
      'Pharmacy (In-patient)'
    ],
    doctorIds: ['d6'] // Dr. Yugal Kishore Mishra
  },
  {
    id: 'p3',
    treatmentId: 't2', // Knee Replacement
    hospitalId: '3', // Fortis
    name: 'Robotic Knee Replacement',
    duration: '10 Days',
    price: 12000,
    inclusions: [
      'Robotic-Assisted Surgery',
      'US FDA Approved Implant',
      '5 Days Hospital Stay',
      '5 Days Hotel Stay (Recovery)',
      'Physiotherapy Sessions',
      'Travel Coordination Assistance'
    ],
    addOns: ['7-Day Kerala Ayurveda Rehab', 'Joint Strengthening Yoga'],
    doctorIds: ['d2'] // Dr. Ashok Rajgopal
  },
  {
    id: 'p4',
    treatmentId: 't2', // Knee Replacement
    hospitalId: '6', // Artemis
    name: 'Economy Knee Care',
    duration: '8 Days',
    price: 7000,
    inclusions: [
      'Standard Knee Replacement',
      'Imported Implant',
      '4 Days Hospital Stay',
      'Airport Transfers',
      'Basic Physiotherapy',
      'Post-op Video Consult'
    ],
    doctorIds: []
  },
  {
    id: 'p5',
    treatmentId: 't3', // Liver Transplant
    hospitalId: '2', // Medanta
    name: 'Comprehensive Liver Transplant',
    duration: '21 Days',
    price: 35000,
    inclusions: [
      'Living Donor Liver Transplant',
      'Donor Hepatectomy charges',
      '21 Days Hospital Stay (Recipient)',
      '10 Days Hospital Stay (Donor)',
      'Post-op Immunosuppressants (Initial)',
      'Lifetime Follow-up Support'
    ],
    doctorIds: ['d4'] // Dr. Arvinder Singh Soin
  },
  {
    id: 'p6',
    treatmentId: 't3', // Liver Transplant
    hospitalId: '5', // Max
    name: 'Advanced Liver Care',
    duration: '20 Days',
    price: 30000,
    inclusions: [
      'Transplant Surgery',
      'Advanced ICU Care',
      'Isolation Room for Infection Control',
      'Dietary Consultation',
      'Translator Services',
      'Guest House Assistance'
    ],
    doctorIds: ['d5'] // Dr. Subhash Gupta
  },
  {
    id: 'p7',
    treatmentId: 't11', // Ayurveda
    hospitalId: '2', // Medanta (Assuming partnership)
    name: 'Holistic Recovery Retreat',
    duration: '14 Days',
    price: 2500,
    inclusions: [
      '14 Days Stay in Wellness Resort',
      'Daily Panchakarma Therapy',
      'Doctor Consultation (Ayurveda)',
      'Satvic Meals (Full Board)',
      'Yoga & Meditation Classes',
      'Airport Transfers'
    ],
    doctorIds: []
  }
];

export const BLOGS: BlogPost[] = [
  {
    id: 'b1',
    title: 'Why India is the Top Destination for Cardiac Surgery',
    excerpt: 'Combining world-class expertise with cost-effective treatment plans, India leads the way in cardiac care.',
    date: 'Oct 12, 2023',
    author: 'Medical Board',
    image: 'https://my-company-dev-uploads.s3.ap-south-1.amazonaws.com/FEATURED-GUIDE-Why-India-is-the-Top-Destination-for-Cardiac-Surgery.webp',
    category: 'Guide'
  },
  {
    id: 'b2',
    title: 'Guide to Medical Travel Preparation',
    excerpt: 'Step-by-step process for international patients to secure their medical travel arrangements swiftly.',
    date: 'Sep 28, 2023',
    author: 'Legal Team',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    category: 'Guide'
  },
  {
    id: 'b3',
    title: 'Patient Story: Sarah’s Journey to a Pain-Free Life',
    excerpt: 'How a robotic knee replacement in Delhi changed Sarah’s life after years of chronic pain.',
    date: 'Nov 15, 2023',
    author: 'Editorial Team',
    image: 'https://my-company-dev-uploads.s3.ap-south-1.amazonaws.com/How-a-robotic-knee-replacement-in-Delhi-changed-Sarah’s-life-after-years-of-chroni.jpg.webp',
    category: 'Story'
  },
  {
    id: 'b4',
    title: 'Integrating Ayurveda with Modern Medicine',
    excerpt: 'Understanding how AYUSH therapies can accelerate post-operative recovery and reduce stress.',
    date: 'Dec 05, 2023',
    author: 'Dr. V. Nair',
    image: 'https://my-company-dev-uploads.s3.ap-south-1.amazonaws.com/Integrating-Ayurveda-with-Modern-Medicine.jpg',
    category: 'Guide'
  },
  {
    id: 'b5',
    title: 'From Nigeria to India: A Kidney Transplant Success',
    excerpt: 'David shares his emotional and physical journey of finding a second chance at life in India.',
    date: 'Jan 10, 2024',
    author: 'David Okafor',
    image: 'https://my-company-dev-uploads.s3.ap-south-1.amazonaws.com/From-Nigeria-to-India-A-Kidney-Transplant-Success.png',
    category: 'Story'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'tm1',
    name: 'Sarah Jenkins',
    origin: 'United Kingdom',
    treatment: 'Hip Replacement',
    quote: 'The level of care I received at Apollo Hospitals was superior to what I would have received back home, and at a fraction of the wait time. MedGlobal handled the entire logistics perfectly.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
    rating: 5
  },
  {
    id: 'tm2',
    name: 'Ahmed Al-Fayed',
    origin: 'UAE',
    treatment: 'Cardiac Surgery',
    quote: 'Dr. Trehan is a miracle worker. The facilities at Medanta are world-class. I am forever grateful to the team for giving me a new lease on life.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
    rating: 5
  },
  {
    id: 'tm3',
    name: 'David Okafor',
    origin: 'Nigeria',
    treatment: 'Kidney Transplant',
    quote: 'From the travel assistance to the post-op care, the experience was seamless. The doctors explained everything clearly and the nursing staff was incredibly kind.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
    rating: 4.8
  }
];
