// 1.	Insert both collections. Find upcoming events (after 2026-12-15) that still have seats, comparing the size of rsvps with capacity using $expr, and the workshops that S04 has RSVP'd to.

db.events.insertMany([
{"_id": "E1", "club": "Coding Club", "title": "Hackathon 2026", "date": ISODate("2026-12-20T09:00:00Z"),
 "venue": "Lab Block", "capacity": 5, "rsvps": ["S01", "S02", "S03", "S05"], "waitlist": [], "tags": ["coding", "competition"]},
{"_id": "E2", "club": "Robotics", "title": "Line Follower Workshop", "date": ISODate("2026-12-18T14:00:00Z"),
 "venue": "Mech Hall", "capacity": 3, "rsvps": ["S03", "S04", "S06"], "waitlist": ["S02"], "tags": ["robotics", "workshop"]},
{"_id": "E3", "club": "Coding Club", "title": "Git Basics", "date": ISODate("2026-12-10T15:00:00Z"),
 "venue": "Lab Block", "capacity": 30, "rsvps": ["S01", "S04"], "waitlist": [], "tags": ["coding", "workshop"], "attended": ["S01"]},
{"_id": "E4", "club": "Music", "title": "Open Mic", "date": ISODate("2026-12-22T17:30:00Z"),
 "venue": "Open Air Theatre", "capacity": 50, "rsvps": [], "waitlist": [], "tags": ["music"]},
{"_id": "E5", "club": "Robotics", "title": "Drone Demo", "date": ISODate("2026-12-05T11:00:00Z"),
 "venue": "Ground", "capacity": 20, "rsvps": ["S02", "S05", "S06"], "waitlist": [], "tags": ["robotics"], "attended": ["S02", "S06"]}
])


// {
//   acknowledged: true,
//   insertedIds: {
//     '0': 'E1',
//     '1': 'E2',
//     '2': 'E3',
//     '3': 'E4',
//     '4': 'E5'
//   }
// }

db.createCollection("students")
{ ok: 1 }
db.students.insertMany([
{"_id": "S01", "name": "Anu", "dept": "CSE", "year": 2},
{"_id": "S02", "name": "Bala", "dept": "ECE", "year": 3},
{"_id": "S03", "name": "Charu", "dept": "CSE", "year": 1},
{"_id": "S04", "name": "Dinesh", "dept": "MECH", "year": 2},
{"_id": "S05", "name": "Esha", "dept": "CSE", "year": 3},
{"_id": "S06", "name": "Farook", "dept": "ECE", "year": 1}
]
)
// {
//   acknowledged: true,
//   insertedIds: {
//     '0': 'S01',
//     '1': 'S02',
//     '2': 'S03',
//     '3': 'S04',
//     '4': 'S05',
//     '5': 'S06'
//   }
// }

// 2.	RSVP S06 to E1 with a single updateOne whose filter only matches when a seat is free and S06 is not already in rsvps ($expr, $ne, $addToSet). Then try to RSVP S01 to E2, which is full: show that the RSVP update matches nothing and add S01 to the waitlist instead.
db.events.find({date: {$gt: ISODate("2026-12-15T00:00:00Z")},$expr: {$lt: [{ $size: "$rsvps" },"$capacity"]}})
// {
//   _id: 'E1',
//   club: 'Coding Club',
//   title: 'Hackathon 2026',
//   date: ISODate('2026-12-20T09:00:00.000Z'),
//   venue: 'Lab Block',
//   capacity: 5,
//   rsvps: [
//     'S01',
//     'S02',
//     'S03',
//     'S05'
//   ],
//   waitlist: [],
//   tags: [
//     'coding',
//     'competition'
//   ]
// }
// {
//   _id: 'E4',
//   club: 'Music',
//   title: 'Open Mic',
//   date: ISODate('2026-12-22T17:30:00.000Z'),
//   venue: 'Open Air Theatre',
//   capacity: 50,
//   rsvps: [],
//   waitlist: [],
//   tags: [
//     'music'
//   ]
// }
db.events.find({tags:"workshops",rsvps:"S04"})
db.events.find({tags: "workshop",rsvps: "S04"})

output:
// {
//   _id: 'E2',
//   club: 'Robotics',
//   title: 'Line Follower Workshop',
//   date: ISODate('2026-12-18T14:00:00.000Z'),
//   venue: 'Mech Hall',
//   capacity: 3,
//   rsvps: [
//     'S03',
//     'S04',
//     'S06'
//   ],
//   waitlist: [
//     'S02'
//   ],
//   tags: [
//     'robotics',
//     'workshop'
//   ]
// }
// {
//   _id: 'E3',
//   club: 'Coding Club',
//   title: 'Git Basics',
//   date: ISODate('2026-12-10T15:00:00.000Z'),
//   venue: 'Lab Block',
//   capacity: 30,
//   rsvps: [
//     'S01',
//     'S04'
//   ],
//   waitlist: [],
//   tags: [
//     'coding',
//     'workshop'
//   ],
//   attended: [
//     'S01'
//   ]
// }

error:
// db.events.updateOne({_id: "E1",$expr: {$lt: [{ $size: "$rsvps" },"$capacity"]},rsvps: { $ne: "S06" }},{$addToSet: {rsvps: "S06"
        
// SyntaxError: Unexpected token, expected "," (2:8)

//   1 | db.events.updateOne({_id: "E1",$expr: {$lt: [{ $size: "$rsvps" },"$capacity"]},rsvps: { $ne: "S06" }},{$addToSet: {rsvps: "S06"
// > 2 |         
//     |         ^
// db.events.updateOne({_id: "E1",$expr: {$lt: [{ $size: "$rsvps" },"$capacity"]},rsvps: { $ne: "S06" }},{$addToSet: {rsvps: "S06"}})
// {
//   acknowledged: true,
//   insertedId: null,
//   matchedCount: 1,
//   modifiedCount: 1,
//   upsertedCount: 0
// }
// db.events.updateOne(
//     {
//         _id: "E2",

//         $expr: {
//             $lt: [
//                 { $size: "$rsvps" },
//                 "$capacity"
//             ]
//         },

//         rsvps: { $ne: "S01" }
//     },
//     {
//         $addToSet: {
//             rsvps: "S01"
//         }
  
// SyntaxError: Unexpected token, expected "," (18:2)

//   16 |             rsvps: "S01"
//   17 |         }
// > 18 |   
//      |   ^
db.events.updateOne(
    {_id: "E2",$expr: {
            $lt: [
                { $size: "$rsvps" },
                "$capacity"
            ]
        },

        rsvps: { $ne: "S01" }
    },{
        $addToSet: {
            rsvps: "S01"
        }
    }
)
output:
// {
//   acknowledged: true,
//   insertedId: null,
//   matchedCount: 0,
//   modifiedCount: 0,
//   upsertedCount: 0
// }

db.events.updateOne({
        _id: "E2",
        waitlist: { $ne: "S01" },
        rsvps: { $ne: "S01" }
    },
    {
        $addToSet: {
            waitlist: "S01"
        }
    }
)
output:
// {
//   acknowledged: true,
//   insertedId: null,
//   matchedCount: 1,
//   modifiedCount: 1,
//   upsertedCount: 0
// }

// 4.	Aggregation: $unwind rsvps, $lookup students and count RSVPs per club per department.
db.events.aggregate([{$unwind: "$rsvps"},
     {
        $lookup: {
            from: "students",
            localField: "rsvps",
            foreignField: "_id",
            as: "student_info"
        }
    },
    {
        $unwind: "$student_info"
    },
    {
        $group: {
            _id: {
                club: "$club",
                department: "$student_info.dept"
            },
            total_rsvps: {
                $sum: 1
            }
        }
    },
    {
        $project: {
            _id: 0,
            club: "$_id.club",
            department: "$_id.department",
            total_rsvps: 1
        }
    },

]);

output

// {
//   total_rsvps: 1,
//   club: 'Robotics',
//   department: 'MECH'
// }
// {
//   total_rsvps: 2,
//   club: 'Robotics',
//   department: 'CSE'
// }
// {
//   total_rsvps: 4,
//   club: 'Coding Club',
//   department: 'CSE'
// }
// {
//   total_rsvps: 2,
//   club: 'Coding Club',
//   department: 'ECE'
// }
// {
//   total_rsvps: 3,
//   club: 'Robotics',
//   department: 'ECE'
// }
// {
//   total_rsvps: 1,
//   club: 'Coding Club',
//   department: 'MECH'
// }

// 3.	S04 cancels E2: remove S04 from rsvps and move the first waitlisted student into rsvps in one update that uses an aggregation pipeline ($filter, $concatArrays, $slice). Explain in a comment why one update is safer than two.
db.events.updateOne({ _id: "E2" },[{
            $set: {rsvps: {$concatArrays: [{
                            $filter: {
                                input: "$rsvps",
                                as: "student",
                                cond: { $ne: ["$$student", "S04"] }
                            }
                        },
                        { $slice: ["$waitlist", 0, 1] }
                    ]
                },waitlist: {$slice: ["$waitlist",
                        1,
                        { $size: "$waitlist" }
                    ]} }}]);

output
// {
//   acknowledged: true,
//   insertedId: null,
//   matchedCount: 1,
//   modifiedCount: 1,
//   upsertedCount: 0
// }

db.events.aggregate([{$match: {date: {$lt: ISODate("2026-12-15T00:00:00Z")}}},
    {$project: {_id: 1,title: 1,rsvps: 1,attended: {$ifNull: ["$attended", []]},attendance_percentage: {
                $cond: [
                    {
                        $gt: [
                            { $size: "$rsvps" },
                            0
                        ]
                    },
                    {
                        $multiply: [
                            {
                                $divide: [
                                    {
                                        $size: {
                                            $ifNull: ["$attended", []]
                                        }
                                    },
                                    { $size: "$rsvps" }
                                ]
                            },
                            100
                        ]
                    },
                    0
                ]
            },

            not_attended: {
                $setDifference: [
                    "$rsvps",
                    { $ifNull: ["$attended", []] }
                ]
            }
        }
    }

]);
// {
//   _id: 'E3',
//   title: 'Git Basics',
//   rsvps: [
//     'S01',
//     'S04'
//   ],
//   attended: [
//     'S01'
//   ],
//   attendance_percentage: 50,
//   not_attended: [
//     'S04'
//   ]
// }


