reg = {
    "S01": ["CS101", "MA102", "PH103"],
    "S02": ["CS101", "CS104"],
    "S03": ["MA102", "CS104", "EE105"],
    "S04": ["PH103", "EE105"],
    "S05": ["CS101", "MA102", "cs104"],     # lower-case code
    "S06": ["CS101", "CS101", "EE105"],     # same course listed twice
    "S07": ["CS999"],                       # course not in the timetable
}
# (course, date, session)   FN = forenoon, AN = afternoon
tt = [
    ("CS101", "2026-12-21", "FN"),
    ("MA102", "2026-12-21", "FN"),
    ("PH103", "2026-12-22", "AN"),
    ("CS104", "2026-12-22", "AN"),
    ("EE105", "2026-12-23", "FN"),
]
H_C = 6        # seats available per slot
s_sl = [("2026-12-21", "AN"), ("2026-12-22", "FN"), ("2026-12-23", "AN")]
