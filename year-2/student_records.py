# Student Records Manager (Year 2 - OOP and Data Structures)
# Stores Student objects in a list with basic add, search, remove, and top GPA methods.


class Student:
    def __init__(self, student_id, name, gpa):
        self.student_id = student_id
        self.name = name
        self.gpa = gpa

    def __str__(self):
        return f"{self.student_id} | {self.name} | GPA: {self.gpa}"


class StudentRecords:
    def __init__(self):
        self.students = []

    def add_student(self, student):
        if self.search(student.student_id) is not None:
            print(f"Student ID {student.student_id} already exists.")
            return False
        self.students.append(student)
        return True

    def search(self, student_id):
        for student in self.students:
            if student.student_id == student_id:
                return student
        return None

    def remove(self, student_id):
        student = self.search(student_id)
        if student:
            self.students.remove(student)
            return True
        return False

    def top_student(self):
        if not self.students:
            return None
        return max(self.students, key=lambda s: s.gpa)

    def show_all(self):
        for student in self.students:
            print(student)


if __name__ == "__main__":
    records = StudentRecords()
    records.add_student(Student("44501", "Sara", 4.8))
    records.add_student(Student("44502", "Noura", 4.5))
    records.add_student(Student("44503", "Huda", 4.9))
    records.add_student(Student("44501", "Duplicate Check", 4.0))

    print("All students:")
    records.show_all()

    print("\nSearch for 44502:")
    print(records.search("44502"))

    print("\nTop student:")
    print(records.top_student())
