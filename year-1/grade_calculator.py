# Grade Calculator
# A small program from my first year programming course.
# It takes subject marks and prints the average and the letter grade.


def letter_grade(average):
    if average >= 90:
        return "A"
    elif average >= 80:
        return "B"
    elif average >= 70:
        return "C"
    elif average >= 60:
        return "D"
    else:
        return "F"


def main():
    subjects = []
    print("Enter your subjects. Type 'done' when you finish.")

    while True:
        name = input("Subject name: ").strip()
        if name.lower() == "done":
            break
        mark = float(input("Mark out of 100: "))
        subjects.append((name, mark))

    if not subjects:
        print("No subjects entered.")
        return

    total = sum(mark for _, mark in subjects)
    average = total / len(subjects)

    print("\n--- Result ---")
    for name, mark in subjects:
        print(f"{name}: {mark}")
    print(f"Average: {average:.2f}")
    print(f"Grade: {letter_grade(average)}")


if __name__ == "__main__":
    main()
