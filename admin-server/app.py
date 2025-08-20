from flask import Flask, render_template, request, jsonify, redirect, url_for, flash
from flask_sqlalchemy import SQLAlchemy
from flask_login import LoginManager, UserMixin, login_user, login_required, logout_user, current_user
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash
from datetime import datetime
import os
from functools import wraps

app = Flask(__name__, template_folder='templates', static_folder='static')
app.config['SECRET_KEY'] = os.environ.get('ADMIN_SECRET_KEY', 'dev-secret-key-change-this')
app.config['SQLALCHEMY_DATABASE_URI'] = os.environ.get(
    'ADMIN_DATABASE_URL',
    'sqlite:///admin.db'  # For local dev; on PythonAnywhere set ADMIN_DATABASE_URL to your MySQL URI
)
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# Initialize extensions
db = SQLAlchemy(app)
login_manager = LoginManager()
login_manager.init_app(app)
login_manager.login_view = 'login'
CORS(app, resources={r"/api/*": {"origins": "*"}})

# Admin User Model
class AdminUser(UserMixin, db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(200), nullable=False)
    is_active = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def set_password(self, password):
        self.password_hash = generate_password_hash(password)

    def check_password(self, password):
        return check_password_hash(self.password_hash, password)

# --- Domain Models (MySQL-ready) ---
class Member(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(120), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    phone = db.Column(db.String(20), nullable=True)
    status = db.Column(db.String(20), default='active')  # active/inactive
    joined_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'email': self.email,
            'phone': self.phone,
            'status': self.status,
            'joined_at': self.joined_at.isoformat() if self.joined_at else None,
        }

class Event(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    date = db.Column(db.Date, nullable=False)
    time = db.Column(db.String(50), nullable=True)
    location = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text, nullable=True)
    category = db.Column(db.String(50), nullable=True)
    image = db.Column(db.String(300), nullable=True)
    is_registration_open = db.Column(db.Boolean, default=True)
    registration_deadline = db.Column(db.Date, nullable=True)

    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'date': self.date.isoformat() if self.date else None,
            'time': self.time,
            'location': self.location,
            'description': self.description,
            'category': self.category,
            'image': self.image,
            'isRegistrationOpen': self.is_registration_open,
            'registrationDeadline': self.registration_deadline.isoformat() if self.registration_deadline else None,
        }

class NewsItem(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    content = db.Column(db.Text, nullable=False)
    image_url = db.Column(db.String(300), nullable=True)
    published_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'content': self.content,
            'image_url': self.image_url,
            'published_at': self.published_at.isoformat() if self.published_at else None,
        }

class GalleryItem(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=True)
    image_url = db.Column(db.String(300), nullable=False)
    uploaded_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'image_url': self.image_url,
            'uploaded_at': self.uploaded_at.isoformat() if self.uploaded_at else None,
        }

class Registration(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    event_id = db.Column(db.Integer, db.ForeignKey('event.id'), nullable=True)
    player_name = db.Column(db.String(200), nullable=False)
    player_age = db.Column(db.Integer, nullable=False)
    school_club = db.Column(db.String(200), nullable=False)
    fide_id = db.Column(db.String(20), nullable=True)
    email = db.Column(db.String(120), nullable=False)
    phone = db.Column(db.String(20), nullable=False)
    category = db.Column(db.String(50), nullable=False)
    status = db.Column(db.String(20), default='pending')  # pending/approved/rejected
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    payment_method = db.Column(db.String(30), nullable=True)
    payment_code = db.Column(db.String(40), nullable=True)
    amount = db.Column(db.Integer, nullable=True)

    def to_dict(self):
        return {
            'id': self.id,
            'event_id': self.event_id,
            'player_name': self.player_name,
            'player_age': self.player_age,
            'school_club': self.school_club,
            'fide_id': self.fide_id,
            'email': self.email,
            'phone': self.phone,
            'category': self.category,
            'status': self.status,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'payment_method': self.payment_method,
            'payment_code': self.payment_code,
            'amount': self.amount,
        }

# Create tables
with app.app_context():
    os.makedirs(os.path.join(app.static_folder or 'static', 'uploads'), exist_ok=True)
    db.create_all()
    # Create default admin user if none exists
    if not AdminUser.query.filter_by(username='admin').first():
        admin = AdminUser(
            username='admin',
            email='admin@kiambuchess.org',
            is_active=True
        )
        admin.set_password('admin123')  # Change this in production!
        db.session.add(admin)
        db.session.commit()

@login_manager.user_loader
def load_user(user_id):
    return AdminUser.query.get(int(user_id))

def admin_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if not current_user.is_authenticated or not current_user.is_active:
            return redirect(url_for('login', next=request.url))
        return f(*args, **kwargs)
    return decorated_function

# Routes
@app.route('/admin')
@admin_required
def admin_dashboard():
    return render_template('admin/dashboard.html')

@app.route('/admin/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        username = request.form.get('username')
        password = request.form.get('password')
        user = AdminUser.query.filter_by(username=username).first()
        
        if user and user.check_password(password) and user.is_active:
            login_user(user)
            next_page = request.args.get('next')
            return redirect(next_page or url_for('admin_dashboard'))
        
        flash('Invalid username or password', 'error')
    
    return render_template('admin/login.html')

@app.route('/admin/logout')
@login_required
def logout():
    logout_user()
    return redirect(url_for('login'))

# API Routes
@app.route('/admin/api/dashboard/stats')
@login_required
def get_dashboard_stats():
    return jsonify({
        # Keys used by the dashboard template JS
        'members': Member.query.count(),
        'tournaments': Event.query.count(),
        'news': NewsItem.query.count(),
        'messages': 0,
        # Extra keys for API parity if needed
        'users': AdminUser.query.count(),
        'events': Event.query.count(),
        'registrations': Registration.query.count(),
    })

if __name__ == '__main__':
    app.run(debug=True, port=5001)

# ---------------------------
# Simple Token Auth for /api
# ---------------------------
import secrets
from functools import wraps

api_tokens = {}

def auth_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        auth_header = request.headers.get('Authorization', '')
        if not auth_header.startswith('Bearer '):
            return jsonify({'message': 'Unauthorized'}), 401
        token = auth_header.split(' ', 1)[1]
        if token not in api_tokens:
            return jsonify({'message': 'Invalid token'}), 401
        return f(*args, **kwargs)
    return decorated

# ---------------------------
# API: Auth
# ---------------------------
@app.route('/api/auth/login', methods=['POST'])
def api_login():
    data = request.get_json(silent=True) or {}
    username = data.get('username')
    password = data.get('password')
    user = AdminUser.query.filter_by(username=username).first()
    if not user or not user.check_password(password) or not user.is_active:
        return jsonify({'message': 'Invalid credentials'}), 401
    token = secrets.token_hex(32)
    api_tokens[token] = {'user_id': user.id, 'created_at': datetime.utcnow().isoformat()}
    return jsonify({'token': token, 'user': {'id': user.id, 'username': user.username}})

# ---------------------------
# API: Dashboard
# ---------------------------
@app.route('/api/dashboard/stats')
@auth_required
def api_dashboard_stats():
    return jsonify({
        'users': AdminUser.query.count(),
        'events': Event.query.count(),
        'members': Member.query.count(),
        'registrations': Registration.query.count(),
    })

# ---------------------------
# API: Members
# ---------------------------
@app.route('/api/members', methods=['GET'])
@auth_required
def api_get_members():
    members = Member.query.order_by(Member.joined_at.desc()).all()
    return jsonify([m.to_dict() for m in members])

@app.route('/api/members/<int:member_id>', methods=['PUT'])
@auth_required
def api_update_member(member_id):
    member = Member.query.get_or_404(member_id)
    data = request.get_json(silent=True) or {}
    for field in ['name', 'email', 'phone', 'status']:
        if field in data:
            setattr(member, field, data[field])
    db.session.commit()
    return jsonify(member.to_dict())

@app.route('/api/members/<int:member_id>', methods=['DELETE'])
@auth_required
def api_delete_member(member_id):
    member = Member.query.get_or_404(member_id)
    db.session.delete(member)
    db.session.commit()
    return ('', 204)

# ---------------------------
# API: Events
# ---------------------------
@app.route('/api/events', methods=['GET'])
@auth_required
def api_get_events():
    events = Event.query.order_by(Event.date.asc()).all()
    return jsonify([e.to_dict() for e in events])

@app.route('/api/events', methods=['POST'])
@auth_required
def api_create_event():
    data = request.get_json(silent=True) or {}
    try:
        event = Event(
            title=data['title'],
            date=datetime.fromisoformat(data['date']).date() if data.get('date') else None,
            time=data.get('time'),
            location=data['location'],
            description=data.get('description'),
            category=data.get('category'),
            image=data.get('image'),
            is_registration_open=bool(data.get('isRegistrationOpen', True)),
            registration_deadline=(datetime.fromisoformat(data['registrationDeadline']).date() if data.get('registrationDeadline') else None),
        )
        db.session.add(event)
        db.session.commit()
        return jsonify(event.to_dict()), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': 'Invalid event data', 'error': str(e)}), 400

@app.route('/api/events/<int:event_id>', methods=['PUT'])
@auth_required
def api_update_event(event_id):
    event = Event.query.get_or_404(event_id)
    data = request.get_json(silent=True) or {}
    try:
        if 'title' in data: event.title = data['title']
        if 'date' in data: event.date = (datetime.fromisoformat(data['date']).date() if data['date'] else None)
        if 'time' in data: event.time = data['time']
        if 'location' in data: event.location = data['location']
        if 'description' in data: event.description = data['description']
        if 'category' in data: event.category = data['category']
        if 'image' in data: event.image = data['image']
        if 'isRegistrationOpen' in data: event.is_registration_open = bool(data['isRegistrationOpen'])
        if 'registrationDeadline' in data: event.registration_deadline = (datetime.fromisoformat(data['registrationDeadline']).date() if data['registrationDeadline'] else None)
        db.session.commit()
        return jsonify(event.to_dict())
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': 'Invalid event data', 'error': str(e)}), 400

@app.route('/api/events/<int:event_id>', methods=['DELETE'])
@auth_required
def api_delete_event(event_id):
    event = Event.query.get_or_404(event_id)
    db.session.delete(event)
    db.session.commit()
    return ('', 204)

# ---------------------------
# API: News
# ---------------------------
@app.route('/api/news', methods=['GET'])
@auth_required
def api_get_news():
    items = NewsItem.query.order_by(NewsItem.published_at.desc()).all()
    return jsonify([n.to_dict() for n in items])

@app.route('/api/news', methods=['POST'])
@auth_required
def api_create_news():
    data = request.get_json(silent=True) or {}
    news = NewsItem(
        title=data.get('title'),
        content=data.get('content'),
        image_url=data.get('image_url'),
    )
    db.session.add(news)
    db.session.commit()
    return jsonify(news.to_dict()), 201

@app.route('/api/news/<int:news_id>', methods=['PUT'])
@auth_required
def api_update_news(news_id):
    news = NewsItem.query.get_or_404(news_id)
    data = request.get_json(silent=True) or {}
    for field in ['title', 'content', 'image_url']:
        if field in data:
            setattr(news, field, data[field])
    db.session.commit()
    return jsonify(news.to_dict())

@app.route('/api/news/<int:news_id>', methods=['DELETE'])
@auth_required
def api_delete_news(news_id):
    news = NewsItem.query.get_or_404(news_id)
    db.session.delete(news)
    db.session.commit()
    return ('', 204)

# ---------------------------
# API: Gallery
# ---------------------------
@app.route('/api/gallery', methods=['GET'])
@auth_required
def api_get_gallery():
    items = GalleryItem.query.order_by(GalleryItem.uploaded_at.desc()).all()
    return jsonify([g.to_dict() for g in items])

@app.route('/api/gallery', methods=['POST'])
@auth_required
def api_upload_image():
    file = request.files.get('file')
    title = request.form.get('title')
    if not file:
        return jsonify({'message': 'No file uploaded'}), 400
    filename = file.filename
    upload_dir = os.path.join(app.static_folder or 'static', 'uploads')
    os.makedirs(upload_dir, exist_ok=True)
    save_path = os.path.join(upload_dir, filename)
    file.save(save_path)
    public_path = f"/static/uploads/{filename}"
    item = GalleryItem(title=title, image_url=public_path)
    db.session.add(item)
    db.session.commit()
    return jsonify(item.to_dict()), 201

@app.route('/api/gallery/<int:item_id>', methods=['DELETE'])
@auth_required
def api_delete_image(item_id):
    item = GalleryItem.query.get_or_404(item_id)
    db.session.delete(item)
    db.session.commit()
    return ('', 204)

# ---------------------------
# API: Registrations
# ---------------------------
@app.route('/api/registrations/pending', methods=['GET'])
@auth_required
def api_get_pending_registrations():
    regs = Registration.query.filter_by(status='pending').order_by(Registration.created_at.desc()).all()
    return jsonify([r.to_dict() for r in regs])

@app.route('/api/registrations/<int:reg_id>/approve', methods=['PUT'])
@auth_required
def api_approve_registration(reg_id):
    reg = Registration.query.get_or_404(reg_id)
    reg.status = 'approved'
    db.session.commit()
    return jsonify(reg.to_dict())

@app.route('/api/registrations/<int:reg_id>/reject', methods=['PUT'])
@auth_required
def api_reject_registration(reg_id):
    reg = Registration.query.get_or_404(reg_id)
    reg.status = 'rejected'
    db.session.commit()
    return jsonify(reg.to_dict())

# ---------------------------
# Public API
# ---------------------------
@app.route('/api/events/upcoming', methods=['GET'])
def public_upcoming_events():
    today = datetime.utcnow().date()
    events = Event.query.filter(Event.date >= today).order_by(Event.date.asc()).all()
    return jsonify([e.to_dict() for e in events])

@app.route('/api/news/latest', methods=['GET'])
def public_latest_news():
    items = NewsItem.query.order_by(NewsItem.published_at.desc()).limit(10).all()
    return jsonify([n.to_dict() for n in items])

@app.route('/api/gallery/public', methods=['GET'])
def public_gallery():
    items = GalleryItem.query.order_by(GalleryItem.uploaded_at.desc()).all()
    return jsonify([g.to_dict() for g in items])

@app.route('/api/events/register', methods=['POST'])
def public_register_event():
    data = request.get_json(silent=True) or {}
    try:
        event_id = data.get('event_id')
        if not event_id:
            open_event = Event.query.filter_by(is_registration_open=True).order_by(Event.date.asc()).first()
            event_id = open_event.id if open_event else None
        reg = Registration(
            event_id=event_id,
            player_name=data['player_name'],
            player_age=int(data['player_age']),
            school_club=data['school_club'],
            fide_id=data.get('fide_id'),
            email=data['email'],
            phone=data['phone'],
            category=data['category'],
            payment_method=data.get('payment_method'),
            payment_code=data.get('payment_code'),
            amount=int(data.get('amount', 0)) if data.get('amount') else None,
        )
        db.session.add(reg)
        db.session.commit()
        return jsonify({'message': 'Registration received', 'registration': reg.to_dict()}), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': 'Invalid registration data', 'error': str(e)}), 400
