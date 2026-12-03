"""
Lab 01, Problem 3 (homework) - Point in Circle

Write the body of the function below. Save this file as lab01_p3.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.
- Do NOT use loops (for / while) in this lab. if / elif / else is enough.

Check your work (the test file must be in the same folder):
    python test_lab01.py 3
"""


def in_circle(x, y, cx, cy, r):
    """Return True if the point (x, y) is inside the circle or on its edge.

    The circle has its center at (cx, cy) and radius r.
    Otherwise return False.
    """
    pass


if __name__ == "__main__":
    # Try your function here: press F5 in IDLE, or run the file in VS Code.
    # The tests do not run this part.
    print(in_circle(0, 0, 0, 0, 1))
