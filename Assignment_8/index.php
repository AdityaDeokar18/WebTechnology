<?php
include 'db.php';

$result = mysqli_query($conn, "SELECT * FROM students");
?>

<!DOCTYPE html>
<html>
<head>
    <title>Student Management System</title>

    <style>
        body {
            font-family: Arial;
            background: #eef2ff;
            padding: 30px;
        }

        .container {
            background: white;
            padding: 25px;
            border-radius: 10px;
            max-width: 900px;
            margin: auto;
        }

        h2 {
            text-align: center;
            color: #2563eb;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
        }

        th, td {
            border: 1px solid #ddd;
            padding: 12px;
            text-align: center;
        }

        th {
            background: #2563eb;
            color: white;
        }

        a {
            text-decoration: none;
            padding: 7px 12px;
            color: white;
            border-radius: 5px;
        }

        .add {
            background: green;
        }

        .edit {
            background: orange;
        }

        .delete {
            background: red;
        }
    </style>
</head>

<body>

<div class="container">

    <h2>Student Management System</h2>

    <a href="add.php" class="add">Add Student</a>

    <table>
        <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Action</th>
        </tr>

        <?php while ($row = mysqli_fetch_assoc($result)) { ?>

        <tr>
            <td><?php echo $row['id']; ?></td>
            <td><?php echo htmlspecialchars($row['name']); ?></td>
            <td><?php echo htmlspecialchars($row['email']); ?></td>
            <td><?php echo htmlspecialchars($row['course']); ?></td>

            <td>
                <a href="edit.php?id=<?php echo $row['id']; ?>"
                   class="edit">Edit</a>

                <a href="delete.php?id=<?php echo $row['id']; ?>"
                   class="delete"
                   onclick="return confirm('Are you sure?')">Delete</a>
            </td>
        </tr>

        <?php } ?>

    </table>

</div>

</body>
</html>