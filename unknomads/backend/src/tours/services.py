from __future__ import annotations

from dataclasses import dataclass
from datetime import date, timedelta

from tours.models import AvailabilityException, AvailabilityRule, Tour


@dataclass(frozen=True)
class AvailabilityDay:
    day: date
    available: bool


def daterange(start: date, end: date) -> list[date]:
    if end < start:
        return []
    days: list[date] = []
    cur = start
    while cur <= end:
        days.append(cur)
        cur += timedelta(days=1)
    return days


def is_date_available(tour: Tour, d: date) -> bool:
    # Exception overrides everything
    ex = AvailabilityException.objects.filter(tour=tour, date=d).first()
    if ex is not None:
        return ex.is_available

    # Any rule matching => available
    rules = AvailabilityRule.objects.filter(tour=tour, is_active=True)
    return any(rule.matches(d) for rule in rules)


def get_availability(tour: Tour, start: date, end: date) -> list[AvailabilityDay]:
    days = daterange(start, end)
    return [AvailabilityDay(day=d, available=is_date_available(tour, d)) for d in days]