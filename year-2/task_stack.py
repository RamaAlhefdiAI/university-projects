# Task Stack
# Data Structures project: a to-do list that works like a stack.
# The last task added is the first one finished (LIFO).


class TaskStack:
    def __init__(self):
        self.tasks = []

    def push(self, task):
        self.tasks.append(task)
        print(f"Added: {task}")

    def pop(self):
        if not self.tasks:
            print("No tasks left.")
            return None
        task = self.tasks.pop()
        print(f"Finished: {task}")
        return task

    def peek(self):
        if self.tasks:
            return self.tasks[-1]
        return None

    def show(self):
        print("Tasks from top to bottom:")
        for task in reversed(self.tasks):
            print("-", task)


if __name__ == "__main__":
    stack = TaskStack()
    stack.push("Study data structures")
    stack.push("Finish the assignment")
    stack.push("Review lecture notes")
    stack.show()
    print("Next task:", stack.peek())
    stack.pop()
    stack.show()
