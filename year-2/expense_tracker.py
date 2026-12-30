# Expense Tracker (Year 2 - files and lists practice)
# Saves expenses to expenses.csv using UTF-8 so Arabic text works across systems.
import csv
import os

FILE = "expenses.csv"


def add_expense(path=FILE):
    item = input("What did you buy? ").strip()
    if not item:
        print("Item name cannot be empty.")
        return

    raw_amount = input("How much (SAR)? ").strip()
    try:
        amount = float(raw_amount)
    except ValueError:
        print("Please enter a valid number.")
        return

    if amount <= 0:
        print("Amount must be greater than 0.")
        return

    category = input("Category (food, transport, study...): ").strip() or "other"

    with open(path, "a", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow([item, f"{amount:.2f}", category])
    print("Saved.")


def show_expenses(path=FILE):
    if not os.path.exists(path):
        print("No expenses yet.")
        return

    total = 0.0
    shown = 0
    with open(path, newline="", encoding="utf-8") as f:
        for row in csv.reader(f):
            # skip blank or incomplete rows
            if len(row) < 3:
                continue
            try:
                amount = float(row[1])
            except ValueError:
                continue
            print(f"{row[0]} - {amount:.2f} SAR ({row[2]})")
            total += amount
            shown += 1

    if shown == 0:
        print("No valid expenses found.")
        return
    print(f"Total: {total:.2f} SAR")


def main():
    while True:
        print("\n1) Add expense")
        print("2) Show expenses")
        print("3) Exit")
        choice = input("Choose: ").strip()

        if choice == "1":
            add_expense()
        elif choice == "2":
            show_expenses()
        elif choice == "3":
            break
        else:
            print("Wrong choice, try again.")


if __name__ == "__main__":
    main()
