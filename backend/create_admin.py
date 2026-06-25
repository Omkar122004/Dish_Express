from .database import SessionLocal
from .models import Admin
from .hashing import Hash

db = SessionLocal()

admin = Admin(
    name="Admin",
    email="admin@dishexpress.com",
    password=Hash.bcrypt("Admin@123")
)

db.add(admin)
db.commit()

print("Admin Created Successfully")