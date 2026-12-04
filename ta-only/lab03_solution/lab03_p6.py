"""Lab 03, Problem 6 - reference solution (TA only)."""


def two_sum(nums, target):
    first = {}                   # number -> first index where it appears
    for j in range(len(nums)):
        need = target - nums[j]
        if need in first:        # look before adding, so i != j
            return (first[need], j)
        if nums[j] not in first:
            first[nums[j]] = j
    return (-1, -1)
