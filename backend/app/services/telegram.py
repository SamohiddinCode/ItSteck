import httpx
import logging
from html import escape
from app.core.config import settings

logger = logging.getLogger(__name__)


async def send_lead_notification(
    name: str,
    phone: str,
    course_name: str | None,
    telegram_username: str | None = None,
) -> bool:
    if not settings.BOT_TOKEN or not settings.CHAT_ID:
        logger.warning("Telegram BOT_TOKEN or CHAT_ID not configured — skipping")
        return False

    safe_name = escape(name)
    safe_phone = escape(phone)
    course_display = escape(course_name or "Not specified")
    message = (
        f"IT STEK · <b>Заявка</b>\n\n"
        f"👤 Name: {safe_name}\n"
        f"📞 Phone: {safe_phone}\n"
    )
    if telegram_username:
        message += f"✈️ Telegram: @{escape(telegram_username)}\n"
    message += f"📚 {course_display}"

    url = f"https://api.telegram.org/bot{settings.BOT_TOKEN}/sendMessage"
    payload = {
        "chat_id": settings.CHAT_ID,
        "text": message,
        "parse_mode": "HTML",
    }

    logger.info("Sending Telegram lead notification")

    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            response = await client.post(url, json=payload)
            if response.status_code == 200:
                logger.info("✓ Telegram notification sent successfully")
                return True
            else:
                body = response.json()
                logger.error(
                    f"Telegram API error {response.status_code}: "
                    f"code={body.get('error_code')} desc={body.get('description')}"
                )
                # Common fixes hint
                if body.get('error_code') == 401:
                    logger.error("→ BOT_TOKEN is invalid. Get a new one from @BotFather")
                elif body.get('error_code') == 400 and 'chat not found' in body.get('description', '').lower():
                    logger.error(
                        "→ CHAT_ID is wrong or bot is not a member of the group. "
                        "Add the bot to the group first, then send a message in the group, "
                        "then run: curl 'https://api.telegram.org/bot<TOKEN>/getUpdates'"
                    )
                elif body.get('error_code') == 403:
                    logger.error("→ Bot was kicked from the chat or never added as admin")
                return False
    except httpx.TimeoutException:
        logger.error("Telegram request timed out")
        return False
    except Exception as e:
        logger.error("Telegram error: %s", type(e).__name__)
        return False


async def test_telegram() -> dict:
    """Check membership without sending a message or logging credentials."""
    if not settings.BOT_TOKEN or not settings.CHAT_ID:
        return {"ok": False, "status": "unconfigured"}
    base = f"https://api.telegram.org/bot{settings.BOT_TOKEN}/"
    try:
        async with httpx.AsyncClient(timeout=5.0) as client:
            me = (await client.get(base + "getMe")).json()
            if not me.get("ok") or me["result"]["username"].lower() != "itstek_bot":
                return {"ok": False, "status": "bot_unverified"}
            result = (await client.post(base + "getChatMember", json={
                "chat_id": settings.CHAT_ID, "user_id": me["result"]["id"]
            })).json()
            member = result.get("result") or {}
            status = member.get("status", "group_unconfirmed")
            allowed = status in ("member", "administrator", "creator") or (
                status == "restricted" and member.get("is_member") and member.get("can_send_messages")
            )
            return {"ok": bool(allowed), "status": status}
    except (httpx.HTTPError, ValueError, KeyError):
        return {"ok": False, "status": "check_failed"}
