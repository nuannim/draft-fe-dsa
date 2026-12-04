"""Lab 04, Problem 3 - reference solution (TA only)."""


class Clock:
    def __init__(self, hour, minute):
        self.hour = hour
        self.minute = minute

    def tick(self, minutes):
        total = self.hour * 60 + self.minute + minutes
        self.hour = (total // 60) % 24   # % 24 wraps 24:00 back to 00:00
        self.minute = total % 60

    def show(self):
        h = str(self.hour)
        m = str(self.minute)
        if len(h) < 2:
            h = "0" + h
        if len(m) < 2:
            m = "0" + m
        return h + ":" + m
