"""
Lab 03, Problem 4 (homework) - Binary Search with Steps

Write the body of the function below. Save this file as lab03_p4.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab03.py 4
"""


def binary_search(nums, target):
    """nums is sorted. Return (index, steps) found with binary search.

    binary_search([1, 3, 5, 7, 9, 11, 13], 11) -> (5, 2)
    binary_search([1, 3, 5, 7, 9, 11, 13], 4) -> (-1, 3)
    """
