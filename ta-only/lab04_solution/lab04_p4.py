"""Lab 04, Problem 4 - reference solution (TA only)."""


class Stack:
    def __init__(self):
        self.items = []              # the top of the stack is the end of the list

    def push(self, item):
        self.items.append(item)

    def pop(self):
        if self.is_empty():
            return None
        return self.items.pop()

    def peek(self):
        if self.is_empty():
            return None
        return self.items[-1]

    def is_empty(self):
        return len(self.items) == 0

    def size(self):
        return len(self.items)
