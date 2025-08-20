# Kiambu Chess Admin Server

This is the admin server for the Kiambu Chess Association website. It provides a secure interface for managing members, tournaments, news, and other administrative tasks.

## Features

- Secure admin authentication
- Dashboard with key metrics
- Member management
- Tournament management
- News management
- Responsive design

## Prerequisites

- Python 3.8+
- PostgreSQL or MySQL (or SQLite for development)
- Node.js and npm (for frontend assets if needed)

## Installation

1. Clone the repository
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Set up environment variables. Create a `.env` file in the project root:
   ```
   FLASK_APP=app.py
   FLASK_ENV=development
   SECRET_KEY=your-secret-key
   DATABASE_URL=postgresql://username:password@localhost/kiambu_chess_admin
   ```
5. Initialize the database:
   ```bash
   flask db upgrade
   ```

## Running the Application

### Development
```bash
export FLASK_APP=app.py
export FLASK_ENV=development
flask run --port=5001
```

### Production
```bash
gunicorn -w 4 -b :5001 app:app
```

## Default Admin Account

- Username: admin
- Password: admin123

**Important:** Change the default password after first login.

## API Endpoints

- `GET /admin` - Admin dashboard
- `GET /admin/login` - Admin login page
- `POST /admin/login` - Handle login
- `GET /admin/logout` - Logout
- `GET /admin/api/dashboard/stats` - Get dashboard statistics

## Directory Structure

```
admin-server/
├── app.py                 # Main application
├── requirements.txt       # Python dependencies
├── config.py              # Configuration
├── .env                   # Environment variables
├── static/                # Static files (CSS, JS, images)
└── templates/             # HTML templates
    └── admin/             # Admin templates
        ├── base.html      # Base template
        ├── login.html     # Login page
        └── dashboard.html # Dashboard
```

## Deployment

### PythonAnywhere

1. Upload the admin-server directory to your PythonAnywhere account
2. Create a new web app with manual configuration (Python 3.8+)
3. Set up a virtual environment and install dependencies
4. Configure the web app to use the WSGI file
5. Set up environment variables in the web app configuration
6. Reload the web app

## Security

- Uses Flask-Login for authentication
- Password hashing with Werkzeug
- CSRF protection
- Secure session management
- Environment-based configuration

## License

This project is proprietary software of Kiambu Chess Association.
