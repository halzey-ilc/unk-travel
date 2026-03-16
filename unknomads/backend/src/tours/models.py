from __future__ import annotations

from datetime import date

from django.core.exceptions import ValidationError
from django.db import models
from django.utils.text import slugify


class TourCategory(models.Model):
    slug = models.SlugField(max_length=80, unique=True)
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["order", "slug"]

    def __str__(self) -> str:
        return self.slug


class Tour(models.Model):
    class Difficulty(models.TextChoices):
        EASY = "easy", "Easy"
        MEDIUM = "medium", "Medium"
        HARD = "hard", "Hard"

    category = models.ForeignKey(
        TourCategory, on_delete=models.PROTECT, related_name="tours"
    )
    slug = models.SlugField(max_length=120, unique=True)
    duration_days = models.PositiveIntegerField(default=1)
    difficulty = models.CharField(
        max_length=16, choices=Difficulty.choices, default=Difficulty.EASY
    )
    base_price = models.DecimalField(
        max_digits=10, decimal_places=2, null=True, blank=True
    )
    currency = models.CharField(max_length=8, default="USD")
    cover_image = models.ImageField(upload_to="tours/covers/", blank=True, null=True)
    is_published = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-updated_at", "slug"]

    def __str__(self) -> str:
        return self.slug

    def clean(self) -> None:
        if not self.slug:
            self.slug = slugify(str(self.pk or ""))


class TourMedia(models.Model):
    tour = models.ForeignKey(Tour, on_delete=models.CASCADE, related_name="media")
    file = models.ImageField(upload_to="tours/media/")
    alt = models.CharField(max_length=160, blank=True, default="")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self) -> str:
        return f"{self.tour.slug} media #{self.id}"


class TourTranslation(models.Model):
    class Lang(models.TextChoices):
        EN = "en", "English"
        RU = "ru", "Russian"
        DE = "de", "German"

    tour = models.ForeignKey(Tour, on_delete=models.CASCADE, related_name="translations")
    lang = models.CharField(max_length=2, choices=Lang.choices)
    title = models.CharField(max_length=180)
    short_description = models.CharField(max_length=280, blank=True, default="")
    description = models.TextField(blank=True, default="")
    highlights = models.TextField(blank=True, default="")
    what_included = models.TextField(blank=True, default="")
    what_not_included = models.TextField(blank=True, default="")

    class Meta:
        unique_together = [("tour", "lang")]
        ordering = ["tour_id", "lang"]

    def __str__(self) -> str:
        return f"{self.tour.slug} ({self.lang})"


class TourItineraryDay(models.Model):
    tour = models.ForeignKey(Tour, on_delete=models.CASCADE, related_name="itinerary")
    day_number = models.PositiveIntegerField()
    order = models.PositiveIntegerField(default=0)

    class Meta:
        unique_together = [("tour", "day_number")]
        ordering = ["order", "day_number", "id"]

    def __str__(self) -> str:
        return f"{self.tour.slug} day {self.day_number}"


class TourItineraryDayTranslation(models.Model):
    itinerary_day = models.ForeignKey(
        TourItineraryDay, on_delete=models.CASCADE, related_name="translations"
    )
    lang = models.CharField(max_length=2, choices=TourTranslation.Lang.choices)
    title = models.CharField(max_length=180, blank=True, default="")
    description = models.TextField(blank=True, default="")

    class Meta:
        unique_together = [("itinerary_day", "lang")]
        ordering = ["itinerary_day_id", "lang"]

    def __str__(self) -> str:
        return f"{self.itinerary_day} ({self.lang})"


class TourFAQ(models.Model):
    tour = models.ForeignKey(Tour, on_delete=models.CASCADE, related_name="faqs")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self) -> str:
        return f"{self.tour.slug} FAQ #{self.id}"


class TourFAQTranslation(models.Model):
    faq = models.ForeignKey(TourFAQ, on_delete=models.CASCADE, related_name="translations")
    lang = models.CharField(max_length=2, choices=TourTranslation.Lang.choices)
    question = models.CharField(max_length=220)
    answer = models.TextField(blank=True, default="")

    class Meta:
        unique_together = [("faq", "lang")]
        ordering = ["faq_id", "lang"]

    def __str__(self) -> str:
        return f"{self.question} ({self.lang})"


class AvailabilityRule(models.Model):
    tour = models.ForeignKey(Tour, on_delete=models.CASCADE, related_name="availability_rules")
    season_start = models.DateField()
    season_end = models.DateField()
    # Store weekdays as "0,1,2,3,4,5,6" where 0=Mon ... 6=Sun
    available_weekdays = models.CharField(
        max_length=32,
        default="0,1,2,3,4,5,6",
        help_text="Comma-separated weekdays: 0=Mon ... 6=Sun",
    )
    min_people = models.PositiveIntegerField(null=True, blank=True)
    max_people = models.PositiveIntegerField(null=True, blank=True)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["tour_id", "-season_start", "id"]

    def __str__(self) -> str:
        return f"{self.tour.slug} rule {self.season_start}..{self.season_end}"

    def clean(self) -> None:
        if self.season_start > self.season_end:
            raise ValidationError("season_start must be <= season_end")
        weekdays = self.weekday_set()
        if not weekdays:
            raise ValidationError("available_weekdays must contain at least one weekday")
        if any(w < 0 or w > 6 for w in weekdays):
            raise ValidationError("available_weekdays must be between 0 and 6")

    def weekday_set(self) -> set[int]:
        parts = [p.strip() for p in self.available_weekdays.split(",") if p.strip()]
        result: set[int] = set()
        for p in parts:
            if p.isdigit():
                result.add(int(p))
        return result

    def matches(self, d: date) -> bool:
        if not self.is_active:
            return False
        if d < self.season_start or d > self.season_end:
            return False
        return d.weekday() in self.weekday_set()


class AvailabilityException(models.Model):
    tour = models.ForeignKey(Tour, on_delete=models.CASCADE, related_name="availability_exceptions")
    date = models.DateField()
    is_available = models.BooleanField(default=False)
    note = models.CharField(max_length=200, blank=True, default="")

    class Meta:
        unique_together = [("tour", "date")]
        ordering = ["tour_id", "date"]

    def __str__(self) -> str:
        return f"{self.tour.slug} {self.date} => {self.is_available}"   