"""
Lab 04, Problem 1 (in class) - Rectangle

Write the methods of the class below. Save this file as lab04_p1.py.
- Do NOT use input(). The test file makes objects and calls the methods for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab04.py 1
"""


class Rectangle:
    """A rectangle. r = Rectangle(3, 4) -> r.area() is 12."""

    def __init__(self, width, height):
        """Store width and height as self.width and self.height."""

    def area(self):
        """Return width * height."""

    def perimeter(self):
        """Return 2 * (width + height)."""

    def is_square(self):
        """Return True if width and height are the same."""
