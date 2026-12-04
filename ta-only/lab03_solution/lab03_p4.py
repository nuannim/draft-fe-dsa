"""Lab 03, Problem 4 - reference solution (TA only)."""


def binary_search(nums, target):
    lo, hi, steps = 0, len(nums) - 1, 0
    while lo <= hi:
        mid = (lo + hi) // 2
        steps = steps + 1
        if nums[mid] == target:
            return (mid, steps)
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return (-1, steps)
