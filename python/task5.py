
from exam_data import reg, tt, HALL_CAPACITY, SPARE_SLOTS
from task1 import cl_reg
from task2 import lookup
from task3 import detect_clashes
from task4 import count_seats


def suggest_slots(cl_data, tt, c_stu, clashes, spare_slots):

    course_slot = {}
    for course, date, session in tt:
        course_slot[course] = (date, session)

    suggestions = []
    for student, course1, course2 in clashes:

        count1 = len(c_stu.get(course1, set()))
        count2 = len(c_stu.get(course2, set()))

        if count1 <= count2:
            selected_course = course1
        else:
            selected_course = course2

        selected_students = c_stu.get(selected_course, set())
        found_slot = None

        for spare_slot in spare_slots:

            conflict = False

            for student_id in selected_students:

                for other_course in cl_data[student_id]:

                    if other_course == selected_course:
                        continue

                    if course_slot.get(other_course) == spare_slot:
                        conflict = True
                        break

                if conflict:
                    break
            if not conflict:
                found_slot = spare_slot
                break

        if found_slot is not None:

            suggestions.append((selected_course, found_slot))

            course_slot[selected_course] = found_slot

        else:
            suggestions.append(
                (selected_course, "No valid spare slot available")
            )

    return suggestions

cl_data, dropped = cl_reg(reg, tt)

sl_courses, c_stu = lookup(cl_data, tt)

clashes = detect_clashes(cl_data, tt)

slot_count, exceeded = count_seats(
    sl_courses, c_stu, HALL_CAPACITY
)
suggestions = suggest_slots(
    cl_data, tt, c_stu, clashes, SPARE_SLOTS
)


print("\nCLASH REPORT")

if clashes:
    for clash in clashes:
        print(clash)
else:
    print("No clashes found")

print("\nCAPACITY REPORT")

for slot, seats in slot_count.items():

    print(slot, ":", seats, "students")

    if seats > HALL_CAPACITY:
        print("Capacity exceeded!")

if not exceeded:
    print("No capacity exceeded")

print("\nSLOT SUGGESTIONS")
for course, slot in suggestions:
    print(course, "->", slot)