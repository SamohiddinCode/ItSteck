"""Public copy overrides. Only admins may publish; never store secrets here."""
import re
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy import JSON, update
from sqlalchemy.orm import Mapped, mapped_column
from app.core.database import Base
from app.core.deps import CurrentAdmin, DBSession

router = APIRouter(prefix="/site")


class Website(Base):
    __tablename__ = "website"
    id: Mapped[int] = mapped_column(primary_key=True)
    version: Mapped[int] = mapped_column(default=1)
    values: Mapped[dict] = mapped_column(JSON)


class Changes(BaseModel):
    version: int
    values: dict[str, str] = Field(max_length=5000)


links = {
    "phone": r"\+998\d{9}", "businessPhone": r"\+998\d{9}",
    "telegram": r"https://t\.me/[a-zA-Z0-9_]{5,32}/?",
    "businessTelegram": r"https://t\.me/[a-zA-Z0-9_]{5,32}/?",
    "instagram": r"https://(?:www\.)?instagram\.com/[a-zA-Z0-9_.]{1,30}/?",
}
copy_key = r"(ru|uz|en)\.(landing|academy|business|footer|nav|apply|courses|courseDetail|verify|contact)\.[a-zA-Z0-9_.]{1,150}"


@router.get("")
async def read_site(db: DBSession):
    site = await db.get(Website, 1)
    return {"version": site.version, "values": site.values}


@router.patch("")
async def publish(data: Changes, db: DBSession, _: CurrentAdmin):
    if sum(map(len, data.values.values())) > 500000:
        raise HTTPException(413)
    for key, value in data.values.items():
        if not value.strip() or len(value) > 8000 or not (
            re.fullmatch(links[key], value) if key in links else re.fullmatch(copy_key, key)
        ):
            raise HTTPException(422, key)
    result = await db.execute(update(Website).where(
        Website.id == 1, Website.version == data.version
    ).values(values=data.values, version=data.version + 1))
    if not result.rowcount:
        raise HTTPException(409, "version")
    return {"version": data.version + 1, "values": data.values}
