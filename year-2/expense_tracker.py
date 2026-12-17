# expense tracker - small project to practice files and lists
# I save expenses in a csv file so they stay after closing the program
import csv
import os

FILE = "expenses.csv"


def add_expense():
    item = input("What did you buy? ")
    amount = float(input("How much? "))
    category = input("Category (food, transport, study...): ")

    with open(FILE, "a", newline="") as f:
        writer = csv.writer(f)
        writer.writerow([item, amount, category])
    print("saved.")


def show_expenses():
    if not os.path.exists(FILE):
        print("no expenses yet")
        return

    total = 0
    with open(FILE) as f:
        for row in csv.reader(f):
            print(row[0], "-", row[1], "SAR", f"({row[2]})")
            total += float(row[1])
    print("total:", total, "SAR")


while True:
    print("\n1) add expense")
    print("2) show expenses")
    print("3) exit")
    choice = input("choose: ")

    if choice == "1":
        add_expense()
    elif choice == "2":
        show_expenses()
    elif choice == "3":
        break
    else:
        print("wrong choice, try again")
