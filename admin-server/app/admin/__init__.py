from flask import Blueprint, render_template, jsonify, request
from flask_login import login_required, current_user
from ..models import ActivityLog
from . import admin

@admin.route('/')
@login_required
def dashboard():
    """Render the admin dashboard."""
    # Get recent activities
    recent_activities = ActivityLog.query.order_by(
        ActivityLog.created_at.desc()
    ).limit(10).all()
    
    return render_template('admin/dashboard.html', 
                         title='Dashboard',
                         recent_activities=recent_activities)

@admin.route('/profile')
@login_required
def profile():
    """Render the admin profile page."""
    return render_template('admin/profile.html', title='My Profile')

@admin.route('/settings')
@login_required
def settings():
    """Render the admin settings page."""
    return render_template('admin/settings.html', title='Settings')
