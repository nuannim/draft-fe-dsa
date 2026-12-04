"""
Lab 03, Problem 2 (in class) - Linear Search with Steps

Write the body of the function below. Save this file as lab03_p2.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab03.py 2
"""


def linear_search(nums, target):
    """Return (index, steps): where target is (-1 if not there), and how many items you looked at.

    linear_search([4, 8, 1, 9], 1) -> (2, 3)
    linear_search([4, 8, 1, 9], 7) -> (-1, 4)
    """
