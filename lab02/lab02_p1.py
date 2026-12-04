"""
Lab 02, Problem 1 (in class) - Harshad Number

Write the body of the function below. Save this file as lab02_p1.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab02.py 1
"""


def is_harshad(n):
    """Return True if n can be divided by the sum of its digits, else False.

    is_harshad(18) -> True   (1 + 8 = 9, and 18 % 9 == 0)
    is_harshad(19) -> False
    """
