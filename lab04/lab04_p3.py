"""
Lab 04, Problem 3 (homework) - Clock

Write the methods of the class below. Save this file as lab04_p3.py.
- Do NOT use input(). The test file makes objects and calls the methods for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab04.py 3
"""


class Clock:
    """c = Clock(23, 50); c.tick(15) -> c.show() is "00:05"."""

    def __init__(self, hour, minute):
        """Store the hour (0-23) and the minute (0-59)."""

    def tick(self, minutes):
        """Move the clock forward by minutes. Return nothing."""

    def show(self):
        """Return the time as "HH:MM", for example "09:05"."""
