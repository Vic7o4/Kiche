from flask import Blueprint, jsonify, request
from flask_login import login_required, current_user
from ..models import db, User, ActivityLog
from . import api

@api.route('/dashboard/stats')
@login_required
def get_dashboard_stats():
    """Get dashboard statistics."""
    # Get total users (excluding current admin)
    total_users = User.query.filter(User.id != current_user.id).count()
    
    # Get recent activities
    activities = ActivityLog.query.order_by(
        ActivityLog.created_at.desc()
    ).limit(5).all()
    
    # Format activities for JSON response
    activities_data = [{
        'id': activity.id,
        'action': activity.action,
        'details': activity.details,
        'created_at': activity.created_at.isoformat(),
        'user': {
            'username': activity.user.username,
            'email': activity.user.email
        } if activity.user else None
    } for activity in activities]
    
    return jsonify({
        'stats': {
            'total_users': total_users,
            'active_sessions': 0,  # Implement session tracking if needed
            'recent_activities': activities_data
        },
        'status': 'success'
    })

@api.route('/users')
@login_required
def get_users():
    """Get paginated list of users."""
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 10, type=int)
    
    users = User.query.paginate(page=page, per_page=per_page, error_out=False)
    
    return jsonify({
        'users': [{
            'id': user.id,
            'username': user.username,
            'email': user.email,
            'is_active': user.is_active,
            'is_admin': user.is_admin,
            'last_login': user.last_login.isoformat() if user.last_login else None,
            'created_at': user.created_at.isoformat()
        } for user in users.items],
        'pagination': {
            'page': users.page,
            'per_page': users.per_page,
            'total': users.total,
            'pages': users.pages
        },
        'status': 'success'
    })
