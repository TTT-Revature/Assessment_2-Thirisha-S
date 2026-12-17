from exam_data import reg, tt, H_C
from task1 import cl_reg
from task2 import lookup
def count_seats(sl_courses, c_stu, H_C):
    sl_count = {}
    exceeded = []
    for slot, courses in sl_courses.items():
        students = set()
        for course in courses:
            students.update(c_stu[course])

        seats = len(students)
        sl_count[slot] = seats
        if seats > H_C:
            exceeded.append((slot, seats))
    return sl_count, exceeded

if __name__ == "__main__":

    cl_data, dr_courses = cl_reg(reg, tt)
    sl_courses, c_stu = lookup(cl_data, tt)
    sl_count, exceeded = count_seats(
        sl_courses, c_stu, H_C
    )

    print("Seats needed for each slot:")
    print(sl_count)

    print("\nSlots exceeding hall capacity:")
    print(exceeded)