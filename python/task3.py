from itertools import combinations
from exam_data import reg, tt
from task1 import cl_reg


def detect_clashes(cl_data, tt):
    course_slot = {}
    for course, date, session in tt:
        course_slot[course] = (date, session)
    clashes = []
    for student, courses in cl_data.items():
        for course1, course2 in combinations(courses, 2):
            if course_slot[course1] == course_slot[course2]:
                clashes.append((student, course1, course2))
    return clashes

cl_data, dropped = cl_reg(reg, tt)
result = detect_clashes(cl_data, tt)
print("Clash Details:")
for clash in result:
    print(clash)