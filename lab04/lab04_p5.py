"""
Lab 04, Problem 5 (homework) - Circular Queue

Write the methods of the class below. Save this file as lab04_p5.py.
- Do NOT use input(). The test file makes objects and calls the methods for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab04.py 5
"""


class CircularQueue:
    """q = CircularQueue(3); q.enqueue(1); q.enqueue(2) -> q.dequeue() is 1."""

    def __init__(self, capacity):
        """Make a fixed list [None] * capacity, with head = 0 and count = 0."""

    def enqueue(self, item):
        """Add item at the back. Return True, or False if the queue is full."""

    def dequeue(self):
        """Take the front item and return it. Return None if empty."""

    def is_empty(self):
        """Return True if there are no items."""

    def is_full(self):
        """Return True if there are capacity items."""

    def size(self):
        """Return how many items there are."""
