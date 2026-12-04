"""Lab 04, Problem 6 - reference solution (TA only)."""


class HashTable:
    def __init__(self, size):
        self.size = size
        self.buckets = []
        for i in range(size):
            self.buckets.append([])      # each bucket is a list of [key, value] pairs

    def bucket_of(self, key):
        return key % self.size

    def put(self, key, value):
        bucket = self.buckets[self.bucket_of(key)]
        for pair in bucket:
            if pair[0] == key:           # the key is there already: change its value
                pair[1] = value
                return
        bucket.append([key, value])

    def get(self, key):
        for pair in self.buckets[self.bucket_of(key)]:
            if pair[0] == key:
                return pair[1]
        return None

    def count(self):
        total = 0
        for bucket in self.buckets:
            total = total + len(bucket)
        return total
