// Comprehensive information database for the campus system
const campusData = {
    "academic schedules": {
        "description": "Information about class timetables, exam schedules, and academic calendars.",
        "details": {
            "classTimetable": "Classes are held from Monday to Friday, 8:00 AM to 5:00 PM. Check the student portal for your specific schedule.",
            "examSchedule": "Mid-term exams are in the 8th week, final exams in the 15th week of each semester.",
            "academicCalendar": "Fall semester: August 25 - December 15. Spring semester: January 10 - May 5."
        }
    },
    "facility timings": {
        "description": "Opening hours for various campus facilities.",
        "details": {
            "library": "Monday-Friday: 7:00 AM - 11:00 PM, Saturday-Sunday: 9:00 AM - 9:00 PM",
            "gym": "Monday-Friday: 6:00 AM - 10:00 PM, Saturday-Sunday: 8:00 AM - 8:00 PM",
            "computerLabs": "Monday-Friday: 8:00 AM - 10:00 PM, Saturday: 9:00 AM - 5:00 PM, Sunday: Closed",
            "cafeteria": "Monday-Friday: 7:00 AM - 9:00 PM, Saturday-Sunday: 8:00 AM - 8:00 PM"
        }
    },
    "campus events": {
        "description": "Upcoming events, workshops, and activities on campus.",
        "details": {
            "orientation": "New student orientation: August 20-22",
            "careerFair": "Annual Career Fair: October 15, 10:00 AM - 4:00 PM",
            "homecoming": "Homecoming Weekend: November 8-10",
            "workshops": "Various workshops throughout the semester - check the events calendar"
        }
    },
    "dining services": {
        "description": "Information on cafeteria menus, hours, and dietary options.",
        "details": {
            "menu": "Daily changing menu with vegetarian, vegan, and gluten-free options. Special diets accommodated upon request.",
            "hours": "Breakfast: 7:00-9:00 AM, Lunch: 11:00 AM-2:00 PM, Dinner: 5:00-8:00 PM",
            "locations": "Main cafeteria in the Student Center, satellite cafes in residence halls"
        }
    },
    "library resources": {
        "description": "Access to book catalogs, study spaces, and online resources.",
        "details": {
            "catalog": "Online catalog available at library.university.edu. Over 500,000 books and journals.",
            "studySpaces": "Individual study carrels, group study rooms, and quiet zones available.",
            "onlineResources": "Access to JSTOR, IEEE Xplore, and other databases. 24/7 online access with student ID."
        }
    },
    "administrative procedures": {
        "description": "Guidance on registration, fees, transcripts, and other admin tasks.",
        "details": {
            "registration": "Online registration opens two weeks before classes. Use the student portal.",
            "fees": "Tuition due by the 15th of each month. Payment plans available.",
            "transcripts": "Request official transcripts through the registrar's office. Processing takes 3-5 business days.",
            "financialAid": "FAFSA applications due by March 1 for fall semester. Contact financial aid office for assistance."
        }
    }
};

// Keywords for query matching
const keywords = {
    "schedule": "academic schedules",
    "timetable": "academic schedules",
    "exam": "academic schedules",
    "calendar": "academic schedules",
    "facility": "facility timings",
    "library": "facility timings",
    "gym": "facility timings",
    "lab": "facility timings",
    "cafeteria": "facility timings",
    "event": "campus events",
    "workshop": "campus events",
    "orientation": "campus events",
    "career": "campus events",
    "homecoming": "campus events",
    "dining": "dining services",
    "food": "dining services",
    "menu": "dining services",
    "meal": "dining services",
    "library": "library resources",
    "book": "library resources",
    "study": "library resources",
    "resource": "library resources",
    "admin": "administrative procedures",
    "registration": "administrative procedures",
    "fee": "administrative procedures",
    "transcript": "administrative procedures",
    "financial": "administrative procedures"
};
