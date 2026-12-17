from exam_data import reg, tt
from task1 import cl_reg

def lookup(cl_data, tt):
    sl_courses = {}
    for course, date, session in tt:
        slot = (date, session)
        if slot not in sl_courses:
            sl_courses[slot] = set()
        sl_courses[slot].add(course)
    c_stu = {}

    for student, courses in cl_data.items():
        for course in courses:
            if course not in c_stu:
                c_stu[course] = set()

            c_stu[course].add(student)

    return sl_courses, c_stu

if __name__ == "__main__":

    cl_data, dr_courses = cl_reg(reg, tt)
    sl_courses, c_stu = lookup(cl_data, tt)

    print("\n slot -> courses:")
    print(sl_courses)

    print("\n course -> students:")
    print(c_stu)