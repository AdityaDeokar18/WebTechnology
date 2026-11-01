<?php
include 'db.php';

if (!isset($_GET['id']) || !ctype_digit($_GET['id'])) {
    die("Invalid Student ID");
}

$id = (int) $_GET['id'];

$stmt = mysqli_prepare($conn, "SELECT * FROM students WHERE id = ?");
mysqli_stmt_bind_param($stmt, "i", $id);
mysqli_stmt_execute($stmt);

$result = mysqli_stmt_get_result($stmt);
$student = mysqli_fetch_assoc($result);

if (!$student) {
    die("Student not found");
}

if (isset($_POST['update'])) {

    $name = trim($_POST['name']);
    $email = trim($_POST['email']);
    $course = trim($_POST['course']);

    $stmt = mysqli_prepare(
        $conn,
        "UPDATE students SET name=?, email=?, course=? WHERE id=?"
    );

    mysqli_stmt_bind_param($stmt, "sssi", $name, $email, $course, $id);

    if (mysqli_stmt_execute($stmt)) {
        header("Location: index.php");
        exit;
    } else {
        echo "Error updating student";
    }
}
?>

<!DOCTYPE html>
<html>
<head>
    <title>Edit Student</title>
</head>

<body>

<h2>Update Student</h2>

<form method="POST">

    Name:<br>
    <input type="text" name="name"
           value="<?php echo htmlspecialchars($student['name']); ?>"
           required><br><br>

    Email:<br>
    <input type="email" name="email"
           value="<?php echo htmlspecialchars($student['email']); ?>"
           required><br><br>

    Course:<br>
    <input type="text" name="course"
           value="<?php echo htmlspecialchars($student['course']); ?>"
           required><br><br>

    <button type="submit" name="update">Update Student</button>

</form>

<br>
<a href="index.php">Back</a>

</body>
</html>