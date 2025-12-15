from fastapi import APIRouter, HTTPException, Depends
from typing import List
from models import ContactLead, ContactLeadCreate, ContactLeadUpdate
from motor.motor_asyncio import AsyncIOMotorDatabase
from datetime import datetime
import os

router = APIRouter(prefix="/api/leads", tags=["leads"])

# Simple authentication - In production, use proper JWT tokens
ADMIN_USERNAME = os.environ.get('ADMIN_USERNAME', 'admin')
ADMIN_PASSWORD = os.environ.get('ADMIN_PASSWORD', 'aura2025')

def verify_admin(username: str, password: str):
    if username != ADMIN_USERNAME or password != ADMIN_PASSWORD:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    return True

# This will be set by the main app
db: AsyncIOMotorDatabase = None

def set_db(database):
    global db
    db = database

@router.post("/submit", response_model=ContactLead)
async def submit_lead(lead: ContactLeadCreate):
    """Public endpoint - Submit a new contact form lead"""
    lead_dict = lead.dict()
    lead_obj = ContactLead(**lead_dict)
    
    # Save to database
    await db.contact_leads.insert_one(lead_obj.dict())
    
    # Send WhatsApp notification to admin (Optional)
    try:
        send_whatsapp_notification(lead_obj)
    except Exception as e:
        # Don't fail the request if notification fails
        print(f"WhatsApp notification failed: {str(e)}")
    
    return lead_obj

def send_whatsapp_notification(lead: ContactLead):
    """
    Send WhatsApp notification to admin when new lead is submitted
    
    This function prepares a WhatsApp message with lead details.
    For actual sending, you would need to integrate with:
    - Twilio WhatsApp API
    - WhatsApp Business API
    - or other WhatsApp messaging services
    
    For now, this logs the notification message.
    """
    message = f"""
🔔 NEW LEAD ALERT - Aura Commerce

👤 Name: {lead.name}
📧 Email: {lead.email}
📱 Phone: {lead.phone or 'Not provided'}
💬 Message: {lead.message}

⏰ Submitted: {lead.created_at.strftime('%Y-%m-%d %H:%M:%S')}

🔗 View in Admin Panel: /admin
    """
    
    # Log the notification (in production, send via WhatsApp API)
    print("=" * 50)
    print("WhatsApp Notification:")
    print(message)
    print("=" * 50)
    
    # TODO: Integrate with WhatsApp API
    # Example with Twilio:
    # from twilio.rest import Client
    # client = Client(account_sid, auth_token)
    # client.messages.create(
    #     from_='whatsapp:+14155238886',
    #     body=message,
    #     to='whatsapp:+917202096982'
    # )
    
    return message

@router.get("/all", response_model=List[ContactLead])
async def get_all_leads(username: str, password: str):
    """Admin endpoint - Get all leads"""
    verify_admin(username, password)
    
    leads = await db.contact_leads.find().sort("created_at", -1).to_list(1000)
    return [ContactLead(**lead) for lead in leads]

@router.get("/stats")
async def get_lead_stats(username: str, password: str):
    """Admin endpoint - Get lead statistics"""
    verify_admin(username, password)
    
    total = await db.contact_leads.count_documents({})
    new = await db.contact_leads.count_documents({"status": "new"})
    contacted = await db.contact_leads.count_documents({"status": "contacted"})
    converted = await db.contact_leads.count_documents({"status": "converted"})
    
    return {
        "total": total,
        "new": new,
        "contacted": contacted,
        "converted": converted
    }

@router.put("/update/{lead_id}", response_model=ContactLead)
async def update_lead(lead_id: str, update: ContactLeadUpdate, username: str, password: str):
    """Admin endpoint - Update lead status/notes"""
    verify_admin(username, password)
    
    update_data = {k: v for k, v in update.dict().items() if v is not None}
    
    if not update_data:
        raise HTTPException(status_code=400, detail="No fields to update")
    
    result = await db.contact_leads.find_one_and_update(
        {"id": lead_id},
        {"$set": update_data},
        return_document=True
    )
    
    if not result:
        raise HTTPException(status_code=404, detail="Lead not found")
    
    return ContactLead(**result)

@router.delete("/delete/{lead_id}")
async def delete_lead(lead_id: str, username: str, password: str):
    """Admin endpoint - Delete a lead"""
    verify_admin(username, password)
    
    result = await db.contact_leads.delete_one({"id": lead_id})
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Lead not found")
    
    return {"message": "Lead deleted successfully"}