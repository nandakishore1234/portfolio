import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent.parent))

from app.database import SessionLocal, AdminUser, init_db
from app.auth.password import hash_password

def main():
    init_db()

    username = input("Admin username: ").strip()
    password = input("Admin password: ").strip()

    if not username or not password:
        print("Username and password required")
        return

    db = SessionLocal()
    try:
        existing = db.query(AdminUser).filter(AdminUser.username == username).first()
        if existing:
            print(f"User '{username}' already exists")
            return

        admin = AdminUser(
            username=username,
            password_hash=hash_password(password),
            is_active=True,
        )
        db.add(admin)
        db.commit()
        print(f"Admin user '{username}' created successfully")
    finally:
        db.close()

if __name__ == "__main__":
    main()