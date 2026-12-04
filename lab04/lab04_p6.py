"""
Lab 04, Problem 6 (homework) - Hash Table

Write the methods of the class below. Save this file as lab04_p6.py.
- Do NOT use input(). The test file makes objects and calls the methods for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab04.py 6
"""


class HashTable:
    """h = HashTable(10); h.put(3, "cat") -> h.get(3) is "cat"."""

    def __init__(self, size):
        """Make size empty buckets (a list of lists)."""

    def bucket_of(self, key):
        """Return key % size."""

    def put(self, key, value):
        """Store [key, value] in its bucket. If key is there, change its value."""

    def get(self, key):
        """Return the value of key, or None if key is not there."""

    def count(self):
        """Return how many keys are stored."""
