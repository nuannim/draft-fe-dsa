"""
Lab 04, Problem 4 (homework) - Stack

Write the methods of the class below. Save this file as lab04_p4.py.
- Do NOT use input(). The test file makes objects and calls the methods for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab04.py 4
"""


class Stack:
    """s = Stack(); s.push(3); s.push(5) -> s.pop() is 5."""

    def __init__(self):
        """Start with an empty list of items."""

    def push(self, item):
        """Put item on top. Return nothing."""

    def pop(self):
        """Take the top item off and return it. Return None if the stack is empty."""

    def peek(self):
        """Return the top item without taking it. Return None if empty."""

    def is_empty(self):
        """Return True if there are no items."""

    def size(self):
        """Return how many items there are."""
