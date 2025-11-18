
const employees = [
  {
    id: 1,
    firstName: "Ayaan",
    email: "a@b.com",
    password: "123",

    taskCount: {
      active: 1,
      complete: 1,
      newTask: 0,
      failed: 0
    },

    tasks: [
      {
        taskNo: 1,
        active: true,
        newTask: false,
        failed: false,
        complete: false,
        title: "Prepare Sales Report",
        description: "Create and analyze the monthly sales report for Q1.",
        category: "Reporting",
        date: "2025-01-15"
      },
      {
        taskNo: 2,
        active: false,
        newTask: false,
        failed: false,
        complete: true,
        title: "Client Data Update",
        description: "Update client details in the CRM and verify records.",
        category: "Data Entry",
        date: "2025-01-10"
      }
    ]
  },

  {
    id: 2,
    firstName: "Zara",
    email: "employee2@example.com",
    password: "123",

    taskCount: {
      active: 2,
      complete: 1,
      newTask: 0,
      failed: 0
    },

    tasks: [
      {
        taskNo: 1,
        active: true,
        newTask: false,
        failed: false,
        complete: false,
        title: "Design Sale Banner",
        description: "Design a banner for the Republic Day sale campaign.",
        category: "Design",
        date: "2025-01-17"
      },
      {
        taskNo: 2,
        active: true,
        newTask: false,
        failed: false,
        complete: false,
        title: "Social Media Creatives",
        description: "Prepare 3 creatives for Instagram and LinkedIn.",
        category: "Design",
        date: "2025-01-16"
      },
      {
        taskNo: 3,
        active: false,
        newTask: false,
        failed: false,
        complete: true,
        title: "Logo Optimization",
        description: "Optimize logo for mobile and web responsiveness.",
        category: "Branding",
        date: "2025-01-05"
      }
    ]
  },

  {
    id: 3,
    firstName: "Kabir",
    email: "employee3@example.com",
    password: "123",

    taskCount: {
      active: 1,
      complete: 2,
      newTask: 0,
      failed: 0
    },

    tasks: [
      {
        taskNo: 1,
        active: true,
        newTask: false,
        failed: false,
        complete: false,
        title: "Fix Login Bug",
        description: "Debug and fix Google OAuth login issue.",
        category: "Development",
        date: "2025-01-14"
      },
      {
        taskNo: 2,
        active: false,
        newTask: false,
        failed: false,
        complete: true,
        title: "Dark Mode Implementation",
        description: "Add dark mode feature using Tailwind CSS.",
        category: "UI Enhancement",
        date: "2025-01-09"
      },
      {
        taskNo: 3,
        active: false,
        newTask: false,
        failed: false,
        complete: true,
        title: "Speed Optimization",
        description: "Improve page load speed and lighthouse performance.",
        category: "Performance",
        date: "2025-01-07"
      }
    ]
  },

  {
    id: 4,
    firstName: "Rehan",
    email: "employee4@example.com",
    password: "123",

    taskCount: {
      active: 1,
      complete: 1,
      newTask: 0,
      failed: 1
    },

    tasks: [
      {
        taskNo: 1,
        active: true,
        newTask: false,
        failed: false,
        complete: false,
        title: "Schedule Interviews",
        description: "Plan and assign time slots for shortlisted candidates.",
        category: "HR",
        date: "2025-01-18"
      },
      {
        taskNo: 2,
        active: false,
        newTask: false,
        failed: false,
        complete: true,
        title: "Application Review",
        description: "Review and shortlist resumes for backend developer post.",
        category: "HR",
        date: "2025-01-08"
      },
      {
        taskNo: 3,
        active: false,
        newTask: false,
        failed: true,
        complete: false,
        title: "Job Posting",
        description: "Post new openings on LinkedIn and Indeed.",
        category: "Recruitment",
        date: "2025-01-05"
      }
    ]
  },

  {
    id: 5,
    firstName: "Meera",
    email: "employee5@example.com",
    password: "123",

    taskCount: {
      active: 1,
      complete: 2,
      newTask: 0,
      failed: 0
    },

    tasks: [
      {
        taskNo: 1,
        active: true,
        newTask: false,
        failed: false,
        complete: false,
        title: "Inventory Audit",
        description: "Cross-check stock details with ERP records.",
        category: "Operations",
        date: "2025-01-19"
      },
      {
        taskNo: 2,
        active: false,
        newTask: false,
        failed: false,
        complete: true,
        title: "Vendor Payment",
        description: "Process pending supplier invoices.",
        category: "Finance",
        date: "2025-01-11"
      },
      {
        taskNo: 3,
        active: false,
        newTask: false,
        failed: false,
        complete: true,
        title: "Delivery Tracking",
        description: "Resolve delay issues in Zone 4 deliveries.",
        category: "Logistics",
        date: "2025-01-10"
      }
    ]
  }
];

const admin = [
  {
    id: 1,
    email: "admin@example.com",
    password: "123"
  }
];



  export const setLocalStorage = ()=>{
    localStorage.setItem('employees',JSON.stringify(employees))
    localStorage.setItem('admin',JSON.stringify(admin))
}
export const getLocalStorage = ()=>{
    const employees =JSON.parse(localStorage.getItem('employees')) // JSON parse stringify ko object main covert kar ke deyga
    const admin =JSON.parse(localStorage.getItem('admin'))
    // console.table(employees);  
    // console.table(admin); 
    return {employees,admin}; 
  }