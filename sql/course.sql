create database course_registration;
use course_registration;
create table students (
    student_id int primary key,
    name varchar(20) not null,
    dept varchar(10),
    year int
);
create table courses (
    c_id varchar(10) primary key,
    title varchar(20) not null,
    credits int,
    capacity int,
    check (credits between 1 and 5)
);
create table prerequisites (
    course_id varchar(10),
    pre_id varchar(10),
    primary key (course_id, pre_id),
    foreign key (course_id) references courses(c_id),
    foreign key (pre_id) references courses(c_id)
);
create table registrations (
    student_id int,
    c_id varchar(10),
    term varchar(10),
    grade char(1),
    primary key (student_id, c_id, term),
    foreign key (student_id) references students(student_id),
    foreign key (c_id) references courses(c_id),
    check (grade in ('A', 'B', 'C', 'F') or grade is null)
);

insert into students values
(1, 'Arjun', 'CSE', 2),
(2, 'Bhavana', 'CSE', 3),
(3, 'Chris', 'ECE', 2),
(4, 'Divya', 'CSE', 1),
(5, 'Elango', 'MECH', 3);

insert into courses values
('CS101', 'Programming Basics', 4, 40),
('CS201', 'Data Structures', 4, 35),
('CS301', 'Database Systems', 3, 1),
('MA101', 'Calculus', 4, 50),
('MA201', 'Linear Algebra', 3, 30);

insert into registrations values
(1, 'CS101', '2025-ODD', 'A'),
(1, 'MA101', '2025-ODD', 'B'),
(1, 'CS201', '2026-EVEN', 'B'),
(2, 'CS101', '2024-ODD', 'B'),
(2, 'MA101', '2024-ODD', 'C'),
(2, 'CS201', '2025-EVEN', 'A'),
(2, 'CS301', '2026-ODD', NULL),
(3, 'CS101', '2025-ODD', 'F'),
(3, 'MA101', '2025-ODD', 'B'),
(5, 'MA101', '2025-ODD', 'A'),
(5, 'MA201', '2026-EVEN', NULL);

select s.student_id, s.name,
round(sum(case
                when r.grade = 'A' then 10 * c.credits
                when r.grade = 'B' then 8 * c.credits
                when r.grade = 'C' then 6 * c.credits
                when r.grade = 'F' then 0 * c.credits
            end)
        /
        nullif(sum(c.credits), 0),
        2
    ) as cgpa
from students s
left join registrations r on s.student_id = r.student_id and r.grade is not null
left join courses c on r.c_id = c.c_id
group by s.student_id,s.name
order by s.student_id;

select s.student_id, s.name from students s
where not exists ( 
select 1 from prerequisites p where p.course_id = 'CS301'
and not exists (
select 1 from registrations r
where r.student_id = s.student_id and r.c_id = p.pre_id and r.grade is not null and r.grade <> 'F'))
and not exists ( 
select 1 from registrations r
        where r.student_id = s.student_id and r.c_id = 'CS301' and r.term = '2026-ODD');

select case when grouping(s.dept) = 1 then 'GRAND TOTAL' else s.dept end as department,
case when grouping(r.c_id) = 1 then 'SUBTOTAL' else r.c_id end as course,
count(*) as total_registrations, round(100.0 * sum(
case when r.grade is not null and r.grade <> 'F' then 1
else 0 end) / nullif(count(r.grade), 0), 2) as pass_rate_percentage
from registrations r join students s
on r.student_id = s.student_id
group by
    s.dept,
    r.c_id
with rollup;




