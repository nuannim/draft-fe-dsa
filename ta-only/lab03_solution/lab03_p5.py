"""Lab 03, Problem 5 - reference solution (TA only)."""


def has_duplicate(nums):
    seen = set()                 # x in set is O(1); x in list would be O(N)
    for x in nums:
        if x in seen:
            return True
        seen.add(x)
    return False
