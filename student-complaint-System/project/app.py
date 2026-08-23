from flask import Flask, render_template, request, redirect, session, flash, url_for, jsonify
from db import get_db_connection
import uuid
from functools import wraps
from werkzeug.security import check_password_hash

app = Flask(__name__)
app.secret_key = "secret123"


def login_required(f):
    @wraps(f)
    def wrapper(*args, **kwargs):
        if 'admin' not in session:
            return redirect(url_for('login'))
        return f(*args, **kwargs)
    return wrapper


@app.route('/')
def home():
    return render_template('index.html')


@app.route('/submit', methods=['POST'])
def submit():
    title = request.form.get('title')
    description = request.form.get('description')

    if not title or not description:
        flash("Title and Description are required!")
        return redirect(url_for('home'))

    tracking_id = "CMP-" + uuid.uuid4().hex[:6].upper()

    db = get_db_connection()
    cursor = db.cursor()

    cursor.execute("""
        INSERT INTO complaints (title, description, status, created_at, tracking_id, archived)
        VALUES (%s, %s, %s, NOW(), %s, 0)
    """, (title, description, 'Pending', tracking_id))

    db.commit()
    db.close()

    return redirect(url_for('home', success='true'))

@app.route('/login', methods=['GET', 'POST'])
def login():

    # Already logged in
    if 'admin' in session:
        return redirect(url_for('admin'))

    if request.method == 'POST':
        username = request.form.get('username')
        password = request.form.get('password')

        db = get_db_connection()
        cursor = db.cursor()

        cursor.execute("SELECT * FROM admins WHERE username = %s", (username,))
        admin = cursor.fetchone()

        db.close()

        if admin and check_password_hash(admin[2], password):
            session['admin'] = admin[1]   # store username
            return redirect(url_for('admin'))

        flash("Invalid username or password")

    return render_template('login.html')


@app.route('/admin')
@login_required
def admin():
    search = request.args.get('search')

    db = get_db_connection()
    cursor = db.cursor()

    query = """
        SELECT id, tracking_id, title, description, status, created_at
        FROM complaints
        WHERE archived = 0
    """

    params = ()

    if search:
        query += """
        AND (
            tracking_id LIKE %s OR
            title LIKE %s OR
            description LIKE %s OR
            status LIKE %s
        )
        """
        params = (f"%{search}%", f"%{search}%", f"%{search}%", f"%{search}%")

    query += " ORDER BY created_at DESC"

    cursor.execute(query, params)
    complaints = cursor.fetchall()
    db.close()

    return render_template('admin.html', complaints=complaints, search=search)


@app.route('/complaint/<int:id>')
@login_required
def complaint_detail(id):
    db = get_db_connection()
    cursor = db.cursor()

    cursor.execute("""
        SELECT id, tracking_id, title, description, status, created_at
        FROM complaints
        WHERE id = %s
    """, (id,))

    complaint = cursor.fetchone()
    db.close()

    return render_template('detail.html', c=complaint)


@app.route('/update/<int:id>')
@login_required
def update(id):
    db = get_db_connection()
    cursor = db.cursor()

    cursor.execute("UPDATE complaints SET status='Resolved' WHERE id=%s", (id,))

    db.commit()
    db.close()

    return jsonify({"success": True})

@app.route('/archive/<int:id>')
@login_required
def archive(id):
    db = get_db_connection()
    cursor = db.cursor()

    cursor.execute("UPDATE complaints SET archived=1 WHERE id=%s", (id,))

    db.commit()
    db.close()

    return jsonify({"success": True})

@app.route('/archived')
@login_required
def archived():
    db = get_db_connection()
    cursor = db.cursor()

    cursor.execute("""
        SELECT id, tracking_id, title, description, status, created_at
        FROM complaints
        WHERE archived = 1
        ORDER BY created_at DESC
    """)

    complaints = cursor.fetchall()
    db.close()

    return render_template('archived.html', complaints=complaints)


@app.route('/delete/<int:id>')
@login_required
def delete_complaint(id):
    db = get_db_connection()
    cursor = db.cursor()

    cursor.execute("DELETE FROM complaints WHERE id=%s", (id,))
    db.commit()
    db.close()

    return jsonify({"success": True})


@app.route('/restore/<int:id>')
@login_required
def restore(id):
    db = get_db_connection()
    cursor = db.cursor()

    cursor.execute("UPDATE complaints SET archived=0 WHERE id=%s", (id,))
    db.commit()
    db.close()

    return redirect(url_for('archived'))


@app.route('/logout')
def logout():
    session.clear()
    return redirect(url_for('login'))


if __name__ == '__main__':
    app.run(debug=True)