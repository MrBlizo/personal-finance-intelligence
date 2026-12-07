"""Date format setting (1.0.4, issue #25)."""


def test_date_format_defaults_to_auto(api):
    assert api.get("/api/settings").json()["date_format"] == "auto"


def test_date_format_can_be_chosen(api):
    for fmt in ("mdy", "dmy", "ymd", "auto"):
        r = api.put("/api/settings", json={"date_format": fmt})
        assert r.status_code == 200, r.text
        assert r.json()["date_format"] == fmt


def test_date_format_rejects_unknown_values(api):
    r = api.put("/api/settings", json={"date_format": "dd.mm.yy"})
    assert r.status_code == 422
