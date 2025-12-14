from pydantic import BaseModel, EmailStr, Field
from typing import Optional
from datetime import datetime
import uuid

class ContactLead(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: Optional[str] = None
    message: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    status: str = "new"  # new, contacted, converted, closed
    notes: Optional[str] = None

class ContactLeadCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    message: str

class ContactLeadUpdate(BaseModel):
    status: Optional[str] = None
    notes: Optional[str] = None

class AdminAuth(BaseModel):
    username: str
    password: str