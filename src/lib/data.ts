export interface Course {
  id: string;
  title: string;
  category: string;
  description: string;
  deliveryMethod: 'Video' | 'Text' | 'Mixed';
  progress: number;
  thumbnail: string;
  status: 'not-started' | 'in-progress';
  modules?: Module[];
}

export interface Module {
  id: string;
  title: string;
  duration: string;
  type: 'video' | 'text';
  videoUrl?: string;
  textContent?: string;
  completed: boolean;
  description: string;
  quiz?: Quiz;
}

export interface Quiz {
  id: string;
  questions: QuizQuestion[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const continueWatchingCourses: Course[] = [
  {
    id: '1',
    title: 'EHR Basics for Nurses',
    category: 'Digital Health',
    description: 'Foundations of digital charting, workflows, safety with Epic/Cerner concepts',
    deliveryMethod: 'Mixed',
    progress: 69,
    thumbnail: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop',
    status: 'in-progress'
  },
  {
    id: '2',
    title: 'Connecting to a Healthcare Database',
    category: 'Data & Informatics',
    description: 'FHIR / MongoDB integration and healthcare data management',
    deliveryMethod: 'Text',
    progress: 50,
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    status: 'in-progress'
  }
];

export const allCourses: Course[] = [
  {
    id: '1',
    title: 'EHR Basics for Nurses',
    category: 'Digital Health',
    description: 'Foundations of digital charting, workflows, safety.',
    deliveryMethod: 'Mixed',
    progress: 69,
    thumbnail: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop',
    status: 'in-progress'
  },
  {
    id: '3',
    title: 'Python for Healthcare Data Analysis',
    category: 'Data & Informatics',
    description: 'Clean vitals, trends, dashboards.',
    deliveryMethod: 'Video',
    progress: 0,
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    status: 'not-started'
  },
  {
    id: '4',
    title: 'POPIA & Patient Privacy',
    category: 'Compliance & Safety',
    description: 'Handle PHI correctly in digital tools.',
    deliveryMethod: 'Text',
    progress: 20,
    thumbnail: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=400&fit=crop',
    status: 'in-progress'
  },
  {
    id: '5',
    title: 'Medication Administration: Digital MAR',
    category: 'Clinical Practice',
    description: 'Scan, verify, document with e-MAR.',
    deliveryMethod: 'Video',
    progress: 0,
    thumbnail: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=600&h=400&fit=crop',
    status: 'not-started'
  },
  {
    id: '6',
    title: 'Patient Communication & Empathy',
    category: 'Soft Skills',
    description: 'De-escalation and clear explanations.',
    deliveryMethod: 'Mixed',
    progress: 41,
    thumbnail: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&h=400&fit=crop',
    status: 'in-progress'
  },
  {
    id: '7',
    title: 'Shift Leadership for Charge Nurses',
    category: 'Healthcare Management',
    description: 'Huddles, delegation, incident logs.',
    deliveryMethod: 'Text',
    progress: 0,
    thumbnail: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop',
    status: 'not-started'
  },
  {
    id: '8',
    title: 'Telehealth Essentials',
    category: 'Digital Health',
    description: 'Remote triage, etiquette, safety.',
    deliveryMethod: 'Video',
    progress: 0,
    thumbnail: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=400&fit=crop',
    status: 'not-started'
  },
  {
    id: '9',
    title: 'Infection Prevention Refresher',
    category: 'Compliance & Safety',
    description: 'Hand hygiene, isolation, reporting.',
    deliveryMethod: 'Text',
    progress: 0,
    thumbnail: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=600&h=400&fit=crop',
    status: 'not-started'
  }
];

export const courseModules: Record<string, Module[]> = {
  '1': [
    {
      id: 'm1',
      title: 'Introduction to Electronic Health Records',
      duration: '12:45',
      type: 'video',
      videoUrl: 'https://www.youtube.com/embed/W0w31NPCu0g',
      completed: true,
      description: 'Learn the fundamentals of EHR systems and their importance in modern healthcare.',
      quiz: {
        id: 'q1',
        questions: [
          {
            id: 'q1-1',
            question: 'What does EHR stand for?',
            options: ['Electronic Health Record', 'Emergency Health Response', 'Electronic Hospital Register', 'Emergency Health Record'],
            correctAnswer: 0
          }
        ]
      }
    },
    {
      id: 'm2',
      title: 'EHR System Components',
      duration: '15 min read',
      type: 'text',
      textContent: 'Understanding the key components of EHR systems...',
      completed: true,
      description: 'Learn about the different modules and components that make up modern EHR systems.',
      quiz: {
        id: 'q2',
        questions: [
          {
            id: 'q2-1',
            question: 'Which is NOT a typical EHR component?',
            options: ['Patient Demographics', 'Clinical Documentation', 'Social Media Integration', 'Lab Results'],
            correctAnswer: 2
          }
        ]
      }
    },
    {
      id: 'm3',
      title: 'Patient Chart Documentation',
      duration: '15:20',
      type: 'video',
      videoUrl: 'https://www.youtube.com/embed/W0w31NPCu0g',
      completed: false,
      description: 'Best practices for accurate and efficient patient documentation.',
      quiz: {
        id: 'q3',
        questions: [
          {
            id: 'q3-1',
            question: 'When should patient documentation be completed?',
            options: ['At the end of the shift', 'At the point of care', 'Weekly', 'Monthly'],
            correctAnswer: 1
          }
        ]
      }
    },
    {
      id: 'm4',
      title: 'EHR Safety and Compliance',
      duration: '20 min read',
      type: 'text',
      textContent: 'HIPAA compliance and patient privacy in digital systems...',
      completed: false,
      description: 'Understanding HIPAA compliance and patient privacy in digital systems.',
      quiz: {
        id: 'q4',
        questions: [
          {
            id: 'q4-1',
            question: 'What is the main purpose of HIPAA?',
            options: ['Increase hospital revenue', 'Protect patient privacy', 'Speed up documentation', 'Reduce costs'],
            correctAnswer: 1
          }
        ]
      }
    }
  ],
  '4': [
    {
      id: 'm1',
      title: 'Module 1: Introduction to POPIA in Healthcare',
      duration: '30 min read',
      type: 'text',
      textContent: `# Module 1: Introduction to POPIA in Healthcare

## Background and Purpose of POPIA

The Protection of Personal Information Act (POPIA), Act No. 4 of 2013, is South Africa's comprehensive data protection law. It regulates how personal information is collected, stored, used, and shared by both public and private organizations.

## Why POPIA Matters in Healthcare

In healthcare, nurses handle some of the most sensitive personal information daily. From patient diagnoses to treatment plans, this information must be protected to:
- Maintain patient trust
- Uphold professional ethics
- Comply with legal requirements
- Prevent identity theft and fraud

## Key Definitions

**Personal Information**: Any information that can identify a person, including:
- Name, ID number, contact details
- Medical history and health status
- Financial information
- Biometric data

**Processing**: Any operation involving personal information, such as:
- Collecting patient details
- Storing medical records
- Sharing information with specialists
- Deleting old files

**Responsible Party**: The organization or person who determines how and why personal information is processed (e.g., hospitals, clinics)

**Data Subject**: The individual whose personal information is being processed (i.e., the patient)

## The Eight POPIA Conditions

1. **Accountability** - Organizations must ensure compliance
2. **Processing Limitation** - Only collect information for valid reasons
3. **Purpose Specification** - Be clear about why you need the data
4. **Further Processing Limitation** - Don't use data for unrelated purposes
5. **Information Quality** - Keep information accurate and up-to-date
6. **Openness** - Be transparent about data processing
7. **Security Safeguards** - Protect information from loss or unauthorized access
8. **Data Subject Participation** - Allow patients to access and correct their information

## Real-World Example

**Scenario**: A nurse accidentally shares a patient's COVID-19 status on a WhatsApp group.

**POPIA Implications**:
- Unauthorized disclosure of special personal information (health status)
- Breach of confidentiality
- Violation of security safeguards
- Potential disciplinary action and fines
- Loss of patient trust

**Correct Action**: Only share patient information through secure, authorized channels with those directly involved in care.`,
      completed: false,
      description: 'Introduction to POPIA, its purpose, and relevance in healthcare.',
      quiz: {
        id: 'q1',
        questions: [
          {
            id: 'q1-1',
            question: 'What is the main purpose of POPIA?',
            options: [
              'Protect government data',
              'Regulate public service information',
              'Protect personal information and privacy of individuals',
              'Manage hospital records'
            ],
            correctAnswer: 2
          },
          {
            id: 'q1-2',
            question: 'Who is a "data subject" in POPIA terms?',
            options: [
              'The individual whose personal information is being processed',
              'The hospital administrator',
              'The Information Regulator',
              'The nurse collecting information'
            ],
            correctAnswer: 0
          },
          {
            id: 'q1-3',
            question: 'Which of the following is NOT one of the eight conditions of POPIA?',
            options: [
              'Accountability',
              'Security Safeguards',
              'Patient Consent Management',
              'Purpose Specification'
            ],
            correctAnswer: 2
          },
          {
            id: 'q1-4',
            question: 'What does "processing" mean in POPIA?',
            options: [
              'Only storing information',
              'Any operation or activity concerning personal information',
              'Deleting old records',
              'Sharing with doctors only'
            ],
            correctAnswer: 1
          },
          {
            id: 'q1-5',
            question: 'POPIA applies to:',
            options: [
              'Only government hospitals',
              'Only private clinics',
              'All public and private bodies that process personal information',
              'Only large healthcare institutions'
            ],
            correctAnswer: 2
          }
        ]
      }
    },
    {
      id: 'm2',
      title: 'Module 2: Understanding Patient Information and Privacy',
      duration: '30 min read',
      type: 'text',
      textContent: `# Module 2: Understanding Patient Information and Privacy

## Types of Patient Information

Healthcare professionals handle various types of patient information:

### 1. Demographic Information
- Name, age, gender
- Address and contact details
- ID number
- Next of kin details

### 2. Clinical Information
- Medical history
- Diagnosis and treatment plans
- Medication records
- Laboratory and imaging results
- Progress notes

### 3. Financial Information
- Medical aid details
- Payment information
- Billing records

## Special Personal Information

Under POPIA, certain types of information require extra protection:
- **Health status** or medical history
- Religious or philosophical beliefs
- Race or ethnic origin
- Trade union membership
- Political opinions
- Biometric information
- Sexual orientation

## Privacy vs. Confidentiality

**Privacy**: The patient's right to control who has access to their personal information.

**Confidentiality**: The healthcare professional's duty not to disclose patient information without authorization.

While related, these are different concepts. Privacy is a right; confidentiality is an obligation.

## Patient Rights Under POPIA

Patients have the right to:
1. **Access** their personal information
2. **Correct** inaccurate or incomplete information
3. **Know** how their information is being used
4. **Object** to certain uses of their data
5. **Request deletion** of information (with exceptions)

## Common Privacy Breaches in Healthcare

- Leaving patient files unattended
- Discussing patients in public areas (elevators, cafeteria)
- Sharing information on unsecured platforms (WhatsApp, SMS)
- Allowing unauthorized persons to view screens
- Failing to log out of computer systems
- Taking patient records home
- Photographing patient information

## Scenario: The Unattended File

**Situation**: A patient's medical file is left open on the nurses' station desk during a shift change. A visitor walks by and can see the patient's name, diagnosis, and medication list.

**POPIA Risks**:
- Breach of confidentiality
- Violation of security safeguards
- Unauthorized access to special personal information
- Potential for identity theft or discrimination
- Professional misconduct

**Prevention**: Always store files face-down, in locked cabinets, or use electronic systems with automatic timeouts.`,
      completed: false,
      description: 'Different types of patient information and the importance of privacy in nursing.',
      quiz: {
        id: 'q2',
        questions: [
          {
            id: 'q2-1',
            question: 'Which of the following is special personal information?',
            options: [
              'Patient\'s address',
              'Health status',
              'Next of kin name',
              'Medical aid number'
            ],
            correctAnswer: 1
          },
          {
            id: 'q2-2',
            question: 'True or False: Patient privacy and confidentiality mean the same thing.',
            options: [
              'True',
              'False'
            ],
            correctAnswer: 1
          },
          {
            id: 'q2-3',
            question: 'What is one of the patient\'s rights under POPIA?',
            options: [
              'The right to delete all medical records',
              'The right to access and correct their personal information',
              'The right to prevent doctors from sharing information',
              'The right to sue for any disclosure'
            ],
            correctAnswer: 1
          },
          {
            id: 'q2-4',
            question: 'Leaving a patient\'s file open on a desk is a breach of:',
            options: [
              'Only hospital policy',
              'Confidentiality and security safeguards',
              'Nothing if no one sees it',
              'Only financial regulations'
            ],
            correctAnswer: 1
          },
          {
            id: 'q2-5',
            question: 'Nurses should discuss patient information only:',
            options: [
              'During lunch breaks',
              'With family members who ask',
              'With authorized healthcare professionals involved in the patient\'s care',
              'When the patient is not present'
            ],
            correctAnswer: 2
          }
        ]
      }
    },
    {
      id: 'm3',
      title: 'Module 3: Applying POPIA Principles in Nursing Practice',
      duration: '30 min read',
      type: 'text',
      textContent: `# Module 3: Applying POPIA Principles in Nursing Practice

## Collecting and Recording Patient Information

### Best Practices:
- Only collect information necessary for patient care
- Explain to patients why you need the information
- Obtain consent before collecting special personal information
- Record information accurately and legibly
- Date and sign all entries
- Never alter or falsify records

## Storing Physical and Electronic Records

### Physical Records:
- Lock files in secure cabinets when not in use
- Store files in designated, access-controlled areas
- Never leave files unattended
- Shred documents before disposal
- Use secure transport for moving files between departments

### Electronic Records:
- Use strong, unique passwords
- Enable two-factor authentication where available
- Log out when leaving workstations
- Never share login credentials
- Lock screens when stepping away
- Only access records you need for patient care
- Don't access your own or family members' records

## Using Digital Systems Safely

### Electronic Health Records (EHRs):
- Complete mandatory POPIA and data security training
- Follow organizational policies
- Report system vulnerabilities
- Don't bypass security measures

### Mobile Devices:
- Use only hospital-issued devices for work
- Enable device encryption and remote wipe
- Don't store patient data on personal phones
- Avoid taking photos of patient information

### WhatsApp and Social Media:
- **NEVER** share patient information on WhatsApp, Facebook, or other social platforms
- Don't discuss patients in professional groups without de-identifying information
- Be aware that screenshots can be forwarded

## Verbal Communication in Clinical Settings

### Risky Situations:
- Elevators and corridors
- Cafeteria and break rooms
- Reception areas
- Telephone conversations in open spaces

### Safe Practices:
- Use private rooms for sensitive discussions
- Lower your voice when discussing patients
- Use patient identifiers (bed numbers) instead of names in public
- Be mindful of who can overhear you

## Informed Consent and Information Sharing

### When to Obtain Consent:
- Before sharing information with family
- When referring to specialists
- For teaching or research purposes
- When sharing beyond the direct care team

### Exceptions (when consent not required):
- Emergency situations
- Legal obligations (court orders)
- Public health reporting (notifiable diseases)
- Child or elder abuse concerns

## Shift Handovers

### POPIA-Compliant Handovers:
- Conduct bedside handovers when possible
- Use secure handover sheets (return after shift)
- Don't leave handover notes in public areas
- Use patient identifiers, not full names
- Dispose of handover notes securely

## Case Study: The Family Member Request

**Scenario**: A nurse is approached by a family member requesting an update about a patient's condition. The patient has not given written consent.

**What Should the Nurse Do?**

**Step 1**: Politely explain that patient information cannot be shared without consent.

**Step 2**: Check if the patient has listed this person as authorized to receive information.

**Step 3**: If unclear, ask the patient directly if they consent to sharing information with this family member.

**Step 4**: Document the consent (or refusal) in the patient's file.

**Step 5**: Only share information that the patient has agreed to disclose.

**Remember**: Even family members don't have automatic access to patient information. The patient's autonomy and privacy come first.`,
      completed: false,
      description: 'Practical application of POPIA principles in daily nursing tasks.',
      quiz: {
        id: 'q3',
        questions: [
          {
            id: 'q3-1',
            question: 'Before sharing patient information, nurses must ensure:',
            options: [
              'The family member seems trustworthy',
              'The patient has given consent or there is a legal obligation',
              'It is during visiting hours',
              'The information is not too sensitive'
            ],
            correctAnswer: 1
          },
          {
            id: 'q3-2',
            question: 'Which is the safest way to store patient data?',
            options: [
              'On a USB drive in your pocket',
              'In a WhatsApp chat with yourself',
              'Encrypted digital records with password protection',
              'Handwritten notes at home'
            ],
            correctAnswer: 2
          },
          {
            id: 'q3-3',
            question: 'What should you do if a colleague asks for patient information but is not directly involved in the case?',
            options: [
              'Share it if they are a senior nurse',
              'Decline politely and explain confidentiality requirements',
              'Give basic information only',
              'Check with the patient first'
            ],
            correctAnswer: 1
          },
          {
            id: 'q3-4',
            question: 'In POPIA, "processing" includes:',
            options: [
              'Only collecting data',
              'Only storing data',
              'Collecting, storing, using, and deleting personal data',
              'Only deleting data'
            ],
            correctAnswer: 2
          },
          {
            id: 'q3-5',
            question: 'Which of the following is a best practice?',
            options: [
              'Share passwords with trusted colleagues',
              'Leave patient files on your desk overnight',
              'Log out of patient management systems after use',
              'Use personal phones to photograph patient charts'
            ],
            correctAnswer: 2
          }
        ]
      }
    },
    {
      id: 'm4',
      title: 'Module 4: Managing Data Breaches and Compliance',
      duration: '30 min read',
      type: 'text',
      textContent: `# Module 4: Managing Data Breaches and Compliance

## What is a Data Breach?

A data breach occurs when personal information is:
- **Accessed** by unauthorized persons
- **Disclosed** without permission
- **Lost** or stolen
- **Altered** or destroyed unlawfully

### Examples in Healthcare:
- Lost or stolen patient files
- Hacking of hospital systems
- Unauthorized viewing of medical records
- Misdirected emails containing patient data
- Improper disposal of documents
- Lost USB drives or laptops

## Common Causes of Data Breaches

### Human Error (Most Common):
- Sending information to wrong person
- Leaving files unattended
- Weak passwords
- Falling for phishing scams
- Improper disposal

### Malicious Actions:
- Cyberattacks and ransomware
- Theft of devices or records
- Unauthorized snooping by staff
- Deliberate disclosure

### System Failures:
- Software vulnerabilities
- Inadequate security measures
- Lost encryption keys
- System crashes

## The Nurse's Responsibility

### Prevention:
- Follow all security policies
- Complete mandatory training
- Report security concerns
- Never share login credentials
- Secure all patient information

### Detection:
- Be alert to suspicious activity
- Monitor for missing files
- Check for unauthorized access
- Report unusual system behavior

### Response:
- Report breaches immediately
- Contain the breach if possible
- Preserve evidence
- Cooperate with investigations
- Learn from incidents

## Steps When a Breach Occurs

### Step 1: Stop and Secure
- Contain the breach (e.g., retrieve lost files)
- Secure remaining data
- Don't try to cover it up

### Step 2: Report Immediately
- Notify your supervisor or manager
- Contact the Data Protection Officer
- Follow facility's breach response protocol

### Step 3: Document
- Write down what happened
- Note the time, place, and circumstances
- List what information was compromised
- Identify affected patients

### Step 4: Cooperate
- Assist with the investigation
- Provide honest account
- Implement recommended changes

### Step 5: Learn
- Understand what went wrong
- Participate in remedial training
- Help prevent future breaches

## Role of the Information Regulator

The Information Regulator is South Africa's independent body responsible for:
- Enforcing POPIA compliance
- Investigating complaints
- Issuing fines and penalties
- Providing guidance on data protection

### Organizations Must Notify:
- The Information Regulator (within specified timeframe)
- Affected individuals (patients)
- The South African Police Service (if criminal)

## Disciplinary and Legal Consequences

### For Nurses:
- Written warnings
- Suspension
- Dismissal
- Professional misconduct charges (SANC)
- Loss of registration
- Criminal charges in serious cases

### For Organizations:
- Administrative fines up to R10 million
- Criminal penalties (up to 10 years imprisonment for directors)
- Reputational damage
- Civil claims from affected patients

## Practical Scenario: The Lost USB Drive

**Situation**: A nurse loses a USB drive containing patient data in the hospital parking lot.

**Immediate Actions**:

1. **Stop & Secure**: Inform supervisor immediately; check if backup exists; change access credentials for affected systems

2. **Report**: File incident report; notify Data Protection Officer; document affected patients

3. **Notify**: Information Regulator must be notified; affected patients must be informed; police report if contains financial data

4. **Remediate**: Offer support to affected patients; implement encryption policy; ban USB drives; provide staff training

5. **Follow-up**: Review security protocols; disciplinary process; update policies

**Prevention**: Never store patient data on removable devices. Use secure, encrypted, cloud-based systems only.

## Compliance Checklist

✅ Complete POPIA training annually
✅ Use strong, unique passwords
✅ Log out when leaving workstations
✅ Lock physical files when not in use
✅ Only access records you need
✅ Obtain consent before sharing information
✅ Report breaches immediately
✅ Follow organizational policies
✅ Keep knowledge up-to-date
✅ Lead by example

## Remember

**Prevention is better than cure**. Most data breaches are preventable through awareness, training, and adherence to security policies. As a nurse, you are a guardian of patient information—protect it as you would protect the patients themselves.`,
      completed: false,
      description: 'Detecting, reporting, and managing data breaches in healthcare.',
      quiz: {
        id: 'q4',
        questions: [
          {
            id: 'q4-1',
            question: 'What is a data breach?',
            options: [
              'Only when hackers steal information',
              'Unauthorized access, disclosure, or loss of personal information',
              'When a patient complains',
              'Only physical theft of files'
            ],
            correctAnswer: 1
          },
          {
            id: 'q4-2',
            question: 'Who must be notified after a data breach?',
            options: [
              'Only your supervisor',
              'Only the police',
              'The Information Regulator and affected individuals',
              'No one if it was an accident'
            ],
            correctAnswer: 2
          },
          {
            id: 'q4-3',
            question: 'What is the first action a nurse should take after discovering a breach?',
            options: [
              'Delete the evidence',
              'Report it to the supervisor or data protection officer',
              'Try to fix it yourself',
              'Wait to see if anyone notices'
            ],
            correctAnswer: 1
          },
          {
            id: 'q4-4',
            question: 'True or False: POPIA violations can result in fines or imprisonment.',
            options: [
              'True',
              'False'
            ],
            correctAnswer: 0
          },
          {
            id: 'q4-5',
            question: 'To prevent data breaches, nurses should:',
            options: [
              'Use personal devices for convenience',
              'Share passwords with trusted team members',
              'Follow security policies and avoid using personal devices for patient data',
              'Store files at home for safekeeping'
            ],
            correctAnswer: 2
          }
        ]
      }
    }
  ],
  '6': [
    {
      id: 'm1',
      title: 'Active Listening Techniques',
      duration: '10 min read',
      type: 'text',
      textContent: 'Master the art of active listening in patient care...',
      completed: true,
      description: 'Master the art of active listening in patient care.',
      quiz: {
        id: 'q1',
        questions: [
          {
            id: 'q1-1',
            question: 'What is a key component of active listening?',
            options: ['Interrupting to clarify', 'Maintaining eye contact', 'Checking your phone', 'Looking at notes'],
            correctAnswer: 1
          }
        ]
      }
    },
    {
      id: 'm2',
      title: 'De-escalation Strategies',
      duration: '12:15',
      type: 'video',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      completed: true,
      description: 'Effective techniques for managing difficult situations.',
      quiz: {
        id: 'q2',
        questions: [
          {
            id: 'q2-1',
            question: 'First step in de-escalation is to:',
            options: ['Call security', 'Stay calm', 'Raise your voice', 'Leave the room'],
            correctAnswer: 1
          }
        ]
      }
    },
    {
      id: 'm3',
      title: 'Cultural Competency in Healthcare',
      duration: '15:40',
      type: 'video',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      completed: false,
      description: 'Providing culturally sensitive care to diverse patients.',
      quiz: {
        id: 'q3',
        questions: [
          {
            id: 'q3-1',
            question: 'Cultural competency means:',
            options: ['Knowing all cultures', 'Being respectful and aware of differences', 'Avoiding diverse patients', 'Only treating your own culture'],
            correctAnswer: 1
          }
        ]
      }
    }
  ]
};

export const categories = [
  'All courses',
  'Digital Health',
  'Clinical Practice',
  'Healthcare Management',
  'Data & Informatics',
  'Compliance & Safety',
  'Soft Skills'
];
