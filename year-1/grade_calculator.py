# Grade Calculator (Year 1 - Programming Fundamentals)
# Reads subject names and marks out of 100, then prints the average and letter grade.


def letter_grade(average):
    if average >= 90:
        return "A"
    if average >= 80:
        return "B"
    if average >= 70:
        return "C"
    if average >= 60:
        return "D"
    return "F"


def read_mark():
    while True:
        raw = input("Mark out of 100: ").strip()
        try:
            mark = float(raw)
        except ValueError:
            print("Please enter a number.")
            continue

        if 0 <= mark <= 100:
            return mark
        print("Mark must be between 0 and 100.")


def main():
    subjects = []
    print("Enter your subjects. Type 'done' when you finish.")

    while True:
        name = input("Subject name: ").strip()
        if name.lower() == "done":
            break
        if not name:
            print("Subject name cannot be empty.")
            continue
        mark = read_mark()
        subjects.append((name, mark))

    if not subjects:
        print("No subjects entered.")
        return

    average = sum(mark for _, mark in subjects) / len(subjects)

    print("\n--- Result ---")
    for name, mark in subjects:
        print(f"{name}: {mark:g}")
    print(f"Average: {average:.2f}")
    print(f"Grade: {letter_grade(average)}")


if __name__ == "__main__":
    main()
