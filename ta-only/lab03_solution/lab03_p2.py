"""Lab 03, Problem 2 - reference solution (TA only)."""


def linear_search(nums, target):
    steps = 0
    for i in range(len(nums)):
        steps = steps + 1        # count before comparing
        if nums[i] == target:
            return (i, steps)
    return (-1, steps)
