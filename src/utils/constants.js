// 19 NEET PG Subjects + All Subjects option
export const SUBJECTS = [
  'All Subjects',
  'Anatomy',
  'Physiology',
  'Biochemistry',
  'Pathology',
  'Pharmacology',
  'Microbiology',
  'Forensic Medicine',
  'PSM',
  'Medicine',
  'Surgery',
  'OBGYN',
  'Pediatrics',
  'Orthopedics',
  'ENT',
  'Ophthalmology',
  'Anesthesiology',
  'Radiology',
  'Dermatology',
  'Psychiatry'
];

// Daily Timetable Structure - CORRECT VERSION
export const TIMETABLE_BLOCKS = [
  {
    id: 'block1',
    name: 'Study 1',
    startTime:  '04:30',
    endTime: '05:15',
    duration: 45,
    type: 'study',
    color: '#4F46E5',
    trackable: true
  },
  {
    id: 'block2',
    name: 'Study 2',
    startTime: '05:15',
    endTime: '06:00',
    duration:  45,
    type: 'study',
    color: '#7C3AED',
    trackable: true
  },
  {
    id: 'break1',
    name: 'Break',
    startTime: '06:00',
    endTime: '06:15',
    duration: 15,
    type: 'break',
    color: '#9CA3AF',
    trackable:  false
  },
  {
    id: 'block3',
    name: 'Study 3',
    startTime: '06:15',
    endTime: '07:00',
    duration: 45,
    type: 'study',
    color: '#06B6D4',
    trackable: true
  },
  {
    id: 'block4',
    name: 'Study 4',
    startTime:  '07:00',
    endTime: '07:45',
    duration: 45,
    type: 'study',
    color: '#10B981',
    trackable:  true
  },
  {
    id: 'block5',
    name: 'MCQ Session / Study 5',
    startTime: '07:45',
    endTime: '08:30',
    duration: 45,
    type: 'study_mcq',
    color: '#F59E0B',
    trackable: true
  },
  {
    id: 'break2',
    name: 'Breakfast',
    startTime: '08:30',
    endTime: '09:15',
    duration: 45,
    type: 'break',
    color: '#9CA3AF',
    trackable: false
  },
  {
    id: 'block6',
    name: 'Study 6',
    startTime:  '09:15',
    endTime: '10:00',
    duration: 45,
    type: 'study',
    color: '#EF4444',
    trackable: true
  },
  {
    id: 'break3',
    name: 'Break',
    startTime: '10:00',
    endTime: '10:15',
    duration: 15,
    type: 'break',
    color: '#9CA3AF',
    trackable: false
  },
  {
    id: 'block7',
    name:  'Study 7',
    startTime: '10:15',
    endTime: '11:00',
    duration: 45,
    type: 'study',
    color: '#EC4899',
    trackable:  true
  },
  {
    id: 'break4',
    name: 'Tea Break',
    startTime: '11:00',
    endTime: '11:30',
    duration: 30,
    type: 'break',
    color: '#9CA3AF',
    trackable: false
  },
  {
    id: 'block8',
    name:  'Study 8',
    startTime: '11:30',
    endTime: '12:15',
    duration: 45,
    type: 'study',
    color: '#6366F1',
    trackable:  true
  },
  {
    id: 'block9',
    name: 'MCQ Session 1',
    startTime: '12:15',
    endTime: '13:30',
    duration: 75,
    type: 'mcq',
    color: '#8B5CF6',
    trackable: true
  },
  {
    id: 'break5',
    name: 'Lunch Break',
    startTime: '13:30',
    endTime: '14:15',
    duration: 45,
    type: 'break',
    color: '#9CA3AF',
    trackable: false
  },
  {
    id: 'block10',
    name: 'Revision',
    startTime: '14:15',
    endTime: '15:30',
    duration: 75,
    type: 'revision',
    color: '#14B8A6',
    trackable: true
  },
  {
    id: 'break6',
    name: 'Nap/Break',
    startTime: '15:30',
    endTime: '16:30',
    duration: 60,
    type: 'break',
    color: '#9CA3AF',
    trackable: false
  },
  {
    id: 'block11',
    name: 'MCQ Session 2',
    startTime: '16:30',
    endTime: '17:30',
    duration: 60,
    type: 'mcq',
    color: '#F97316',
    trackable: true
  },
  {
    id: 'block12',
    name: 'Revision',
    startTime:  '17:30',
    endTime: '18:15',
    duration: 45,
    type: 'revision',
    color: '#84CC16',
    trackable: true
  },
  {
    id: 'break7',
    name: 'Break',
    startTime: '18:15',
    endTime:  '18:40',
    duration: 25,
    type:  'break',
    color:  '#9CA3AF',
    trackable: false
  },
  {
    id: 'block13',
    name: 'Study 9',
    startTime:  '18:40',
    endTime: '19:30',
    duration: 50,
    type: 'study',
    color: '#EAB308',
    trackable: true
  },
  {
    id: 'block14',
    name: 'Revision',
    startTime:  '19:30',
    endTime: '20:15',
    duration: 45,
    type: 'revision',
    color: '#22D3EE',
    trackable: true
  },
  {
    id: 'break8',
    name: 'Dinner',
    startTime:  '20:15',
    endTime: '21:30',
    duration: 75,
    type: 'break',
    color: '#9CA3AF',
    trackable: false
  },
  {
    id:  'block15',
    name: 'Leftovers',
    startTime:  '21:30',
    endTime: '22:30',
    duration: 60,
    type: 'leftovers',
    color: '#A78BFA',
    trackable: true
  }
];

// Block Status Types
export const BLOCK_STATUS = {
  PENDING: 'pending',
  COMPLETED: 'completed',
  PARTIAL: 'partial'
};

// Block Types
export const BLOCK_TYPES = {
  STUDY: 'study',
  MCQ: 'mcq',
  REVISION: 'revision',
  STUDY_MCQ: 'study_mcq',
  LEFTOVERS: 'leftovers',
  BREAK: 'break'
};

// Revision Reminder Days
export const REVISION_DELAY_DAYS = 4;

// Chart Colors
export const CHART_COLORS = [
  '#4F46E5', '#7C3AED', '#06B6D4', '#10B981', '#F59E0B',
  '#EF4444', '#EC4899', '#6366F1', '#8B5CF6', '#14B8A6',
  '#F97316', '#84CC16', '#EAB308', '#22D3EE', '#A78BFA',
  '#FB923C', '#34D399', '#FBBF24', '#60A5FA', '#C084FC'
];