"""Lab 04, Problem 7 - Follow the Chain (TA solution)."""


class Chain:
    def __init__(self, values, nxt, head):
        self.values = values
        self.nxt = nxt
        self.head = head

    def to_list(self):
        out = []
        i = self.head
        while i is not None:
            out.append(self.values[i])
            i = self.nxt[i]
        return out

    def length(self):
        count = 0
        i = self.head
        while i is not None:
            count += 1
            i = self.nxt[i]
        return count

    def insert_after(self, i, value):
        new = len(self.values)
        self.values.append(value)
        self.nxt.append(self.nxt[i])
        self.nxt[i] = new
        return new
