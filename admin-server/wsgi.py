"""
WSGI config for admin panel.

This module exposes the WSGI "application" callable for the server.
"""
from app import app as application

if __name__ == '__main__':
    application.run()
