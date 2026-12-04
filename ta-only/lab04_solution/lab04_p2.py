"""Lab 04, Problem 2 - reference solution (TA only)."""


class BankAccount:
    def __init__(self, owner):
        self.owner = owner
        self.balance = 0

    def deposit(self, amount):
        self.balance = self.balance + amount
        return self.balance

    def withdraw(self, amount):
        if amount > self.balance:
            return False             # not enough money: change nothing
        self.balance = self.balance - amount
        return True

    def get_balance(self):
        return self.balance
