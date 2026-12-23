"""End-to-end HTTP contract using an isolated local database and no external messages."""
import os
import secrets
import subprocess
import sys
from pathlib import Path


def test_console(tmp_path):
    env = dict(os.environ, DATABASE_URL=f"sqlite+aiosqlite:///{tmp_path}/test.db",
               FIRST_ADMIN_PASSWORD=secrets.token_urlsafe(24), SECRET_KEY=secrets.token_urlsafe(48),
               BOT_TOKEN="", CHAT_ID="", APP_ENV="test", STATIC_DIR="")
    subprocess.run([sys.executable, "-m", "tests.test_console"], cwd=Path(__file__).resolve().parents[1],
                   env=env, check=True)


if __name__ == "__main__":
    from fastapi.testclient import TestClient
    from app.main import app

    with TestClient(app, base_url="http://testserver/api") as c:
        def call(method, path, status=200, **kw):
            r = c.request(method, path, **kw)
            assert r.status_code == status, (path, r.status_code, r.text[:150])
            return r.json()
        assert c.get("leads").status_code in (401,403)
        login = dict(email="admin", password=os.environ["FIRST_ADMIN_PASSWORD"])
        call("POST","auth/login",409,json=login)
        new = secrets.token_urlsafe(20)
        token = call("POST","auth/login",json=dict(login,new_password=new))
        call("POST","auth/login",401,json=login)
        c.headers["Authorization"]="Bearer "+token["access_token"]
        assert call("GET","auth/me")["role"] == "admin"
        site = call("GET","site")
        site["values"]={"ru.landing.title":"Пример","uz.business.sub":"Misol","en.academy.title":"Demo"}
        call("PATCH","site",json=site)
        call("PATCH","site",409,json=site)
        assert call("GET","site")["values"] == site["values"]
        course=call("POST","courses",201,json=dict(title="Demo",description="Training course",price_uzs=125000))
        assert call("GET","courses/"+course["id"])["price_uzs"]==125000
        call("POST","teachers",201,json=dict(name="Teacher",bio="Training instructor"))
        cert=call("POST","certificates",201,json=dict(student_name="Test",course_id=course["id"]))
        assert call("GET","certificates/verify/"+cert["code"])["course_title"]=="Demo"
        manager=dict(email="manager@example.org",password=secrets.token_urlsafe(20))
        call("POST","users",201,json=dict(manager,role="manager",full_name="Test Manager"))
        del c.headers["Authorization"]
        data=dict(name="Example",phone="+998900000000",source="apply",course_id=course["id"])
        call("POST","applications",422,json=data)
        call("POST","applications",201,json=dict(data,consent=True))
        call("POST","applications",201,json=dict(data,consent=True,source="business",company="Example"))
        token=call("POST","auth/login",json=manager)
        c.headers["Authorization"]="Bearer "+token["access_token"]
        call("PATCH","site",403,json=site)
        call("GET","users",403)
        leads=call("GET","leads")
        assert leads["total"]==2 and all(row["delivery"]=="failed" for row in leads["items"])
        assert any("B2B" in row["details"] for row in leads["items"])
