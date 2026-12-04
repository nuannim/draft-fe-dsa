"""
Lab 04, Problem 2 (in class) - Bank Account

Write the methods of the class below. Save this file as lab04_p2.py.
- Do NOT use input(). The test file makes objects and calls the methods for you.
- Do NOT print the answer. Use `return` to send it back.

Check your work (the test file must be in the same folder):
    python test_lab04.py 2
"""


class BankAccount:
    """a = BankAccount("Ann") -> a.deposit(100) is 100, a.withdraw(130) is False."""

    def __init__(self, owner):
        """Store the owner as self.owner. The balance starts at 0."""

    def deposit(self, amount):
        """Add amount to the balance. Return the new balance."""

    def withdraw(self, amount):
        """Take amount out only if the balance is big enough. Return True or False."""

    def get_balance(self):
        """Return the balance."""
