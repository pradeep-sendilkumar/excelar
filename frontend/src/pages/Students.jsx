import { useState } from "react";

function Students() {
    const [students, setStudents] = useState([
        {
            id: 1,
            name: "Pradeep",
            email: "pradde@gmail.com",
            course: "python"
        },
        {
            id: 2,
            name: "PP",
            email: "prar@gmail.com",
            course: "maths"
        },
        {
            id: 3,
            name: "til",
            email: "pa@gmail.com",
            course: "java"
        }
    ]);

    function handleDelete(id) {
        const updatedStudents = students.filter(
            (student) => student.id !== id
        );

        setStudents(updatedStudents);
    }

    return (
        <div className="container">
            <h2>Student Management System</h2>
            <h3>Students List</h3>

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Course</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {students.map((student) => (
                        <tr key={student.id}>
                            <td>{student.id}</td>
                            <td>{student.name}</td>
                            <td>{student.email}</td>
                            <td>{student.course}</td>
                            <td>
                                <button
                                    onClick={() => handleDelete(student.id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Students;