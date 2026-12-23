"""Keep the application even when Telegram is unavailable."""
from typing import Literal
from uuid import UUID
from fastapi import APIRouter, BackgroundTasks
from pydantic import BaseModel, ConfigDict, Field, field_validator
from app.core.deps import DBSession
from app.core.database import AsyncSessionLocal
from app.models.course import Course
from app.models.lead import Lead
from app.services.telegram import send_lead_notification
from app.utils.phone import normalize_phone
from app.utils.telegram_handle import normalize_telegram_handle

router = APIRouter()


class Application(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True, str_max_length=500, extra="forbid")
    source: Literal["apply", "business"]
    name: str = Field(min_length=1, max_length=255)
    consent: Literal[True]
    phone: str
    course_id: UUID | None = None
    course: str | None = None
    telegram: str | None = None
    company: str = ""
    team: str = ""
    direction: str = ""
    contact: str = ""
    notes: str = ""

    _phone = field_validator("phone")(normalize_phone)
    _telegram = field_validator("telegram")(normalize_telegram_handle)


async def notify(lead_id: UUID):
    async with AsyncSessionLocal() as db:
        lead = await db.get(Lead, lead_id)
        if not lead:
            return
        ok = await send_lead_notification(lead.name, lead.phone, lead.details, lead.telegram_username)
        lead.delivery = "sent" if ok else "failed"
        await db.commit()


@router.post("/applications", status_code=201)
async def submit(data: Application, db: DBSession, tasks: BackgroundTasks):
    if data.source == "business":
        if not data.company:
            from fastapi import HTTPException
            raise HTTPException(422, "company")
        fields = [("Компания", data.company), ("Команда", data.team),
                  ("Направление", data.direction), ("Контакт", data.contact),
                  ("Пожелания", data.notes)]
        details = "B2B\n" + "\n".join(f"{k}: {v}" for k, v in fields if v)
        course = None
    else:
        course = await db.get(Course, data.course_id) if data.course_id else None
        details = "Обучение · " + (course.title if course else data.course or "Без выбора курса")
    lead = Lead(name=data.name, phone=data.phone, telegram_username=data.telegram,
                course_id=course.id if course else None, details=details, delivery="pending")
    db.add(lead)
    await db.commit()
    tasks.add_task(notify, lead.id)
    return {"ok": True}
