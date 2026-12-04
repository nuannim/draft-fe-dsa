"""Lab 04, Problem 5 - reference solution (TA only)."""


class CircularQueue:
    def __init__(self, capacity):
        self.items = [None] * capacity   # a fixed list: it never grows
        self.capacity = capacity
        self.head = 0                    # index of the first item
        self.count = 0

    def enqueue(self, item):
        if self.is_full():
            return False
        tail = (self.head + self.count) % self.capacity   # wraps around to index 0
        self.items[tail] = item
        self.count = self.count + 1
        return True

    def dequeue(self):
        if self.is_empty():
            return None
        item = self.items[self.head]
        self.items[self.head] = None
        self.head = (self.head + 1) % self.capacity
        self.count = self.count - 1
        return item

    def is_empty(self):
        return self.count == 0

    def is_full(self):
        return self.count == self.capacity

    def size(self):
        return self.count
