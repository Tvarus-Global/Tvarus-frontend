export interface Review {
  id: string;
  userName: string;
  userLocation: string;
  rating: number;
  comment: string;
  date: string;
  treatment?: string; // Optional: specify what treatment they had
}

export interface Hospital {
  id: string;
  name: string;
  location: string;
  image: string;
  otherImages?: string[];
  accreditations: string[];
  specialties: string[];
  rating: number;
  reviews?: Review[];
  established: number;
  description?: string;
  infrastructure?: string[];
  website?: string;
  phone?: string;
}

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
