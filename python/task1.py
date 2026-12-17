from exam_data import reg, tt

def cl_reg(reg, tt):
    valid = set()

    for course, date, session in tt:
        valid.add(course)
    cl_data = {}
    dr_courses = []
    for student, courses in reg.items():
        student_courses = []

        for course in courses:
            course = course.upper()
            if course not in valid:
                dr_courses.append((student, course))
            elif course not in student_courses:
                student_courses.append(course)
        cl_data[student] = student_courses

    return cl_data, dr_courses

if __name__ == "__main__":

    cl_data, dr_courses = cl_reg(
        reg, tt
    )

    print("Clean Registrations:")
    print(cl_data)

    print("\nDropp Courses:")
    print(dr_courses)
