# JobConnect – Job Portal Application

## About the Project
JobConnect is a full-stack job portal application that connects job seekers with employers. Users can register, log in, explore job opportunities, apply for jobs, and manage their profiles.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Bootstrap
- Axios

### Backend
- Python
- Django
- Django REST Framework
- JWT Authentication

### Database
- MySQL

### Deployment
- Frontend: Netlify
- Backend: Render
- Database: Aiven

## Features
- User Registration and Login
- JWT Authentication
- Browse Available Jobs
- Search and Filter Jobs
- Apply for Jobs
- View My Applications
- Manage User Profile
- Admin Dashboard
- Job Management

## Project Structure
```text
JobConnect/
├── backend/
│   ├── JobProject/
│   ├── accounts/
│   ├── jobs/
│   └── requirements.txt
│
└── frontend/
    ├── public/
    ├── src/
    ├── package.json
    └── package-lock.json
```

## Live Demo
- Frontend: https://job-frontend-47.netlify.app/
- Backend API: https://jobconnect-12.onrender.com/api/
- Admin Panel: https://jobconnect-12.onrender.com/admin/

## Installation and Setup

### Backend Setup
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## Future Enhancements
- Resume Upload
- Email Notifications
- Advanced Job Recommendations
- Employer Dashboard

## Author
**Radhiga Sivakumar**

B.Tech – Information Technology

## License
This project is developed for educational purposes.
