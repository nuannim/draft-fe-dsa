"""
Lab 03, Problem 6 (homework) - Two Sum

Write the body of the function below. Save this file as lab03_p6.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab03.py 6
"""


def two_sum(nums, target):
    """Return (i, j) with i < j and nums[i] + nums[j] == target (smallest j, then smallest i). Must be fast: O(N).

    two_sum([2, 7, 11, 15], 9) -> (0, 1)
    two_sum([1, 2], 7) -> (-1, -1)
    """
