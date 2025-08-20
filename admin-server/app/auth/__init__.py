from flask import Blueprint, render_template, redirect, url_for, flash, request
from flask_login import login_user, logout_user, login_required, current_user
from ..models import User, ActivityLog
from .forms import LoginForm

# Create blueprint
auth = Blueprint('auth', __name__)

@auth.route('/login', methods=['GET', 'POST'])
def login():
    """Handle user login."""
    if current_user.is_authenticated:
        return redirect(url_for('admin.dashboard'))
    
    form = LoginForm()
    if form.validate_on_submit():
        user = User.query.filter_by(username=form.username.data).first()
        
        if user is None or not user.check_password(form.password.data):
            flash('Invalid username or password', 'danger')
            return redirect(url_for('auth.login'))
        
        if not user.is_active:
            flash('Your account is disabled', 'warning')
            return redirect(url_for('auth.login'))
        
        # Update last login time
        user.last_login = datetime.utcnow()
        db.session.commit()
        
        # Log the login
        login_user(user, remember=form.remember_me.data)
        next_page = request.args.get('next')
        
        # Log the activity
        user.log_activity(
            'login',
            details={
                'ip': request.remote_addr,
                'user_agent': request.user_agent.string
            }
        )
        
        flash('You have been logged in successfully!', 'success')
        return redirect(next_page or url_for('admin.dashboard'))
    
    return render_template('auth/login.html', title='Login', form=form)

@auth.route('/logout')
@login_required
def logout():
    """Handle user logout."""
    # Log the logout activity
    current_user.log_activity(
        'logout',
        details={
            'ip': request.remote_addr,
            'user_agent': request.user_agent.string
        }
    )
    
    logout_user()
    flash('You have been logged out.', 'info')
    return redirect(url_for('auth.login'))
