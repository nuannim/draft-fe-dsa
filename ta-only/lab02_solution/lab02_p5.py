"""Lab 02, Problem 5 - reference solution (TA only)."""


def rotate(nums, k):
    n = len(nums)
    if n == 0:
        return []
    result = [0] * n
    for i in range(n):
        result[(i + k) % n] = nums[i]   # % wraps the index around, like a circular queue
    return result
