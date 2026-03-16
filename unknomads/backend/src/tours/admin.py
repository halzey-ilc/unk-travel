from __future__ import annotations

from django.contrib import admin

from tours.models import (
    AvailabilityException,
    AvailabilityRule,
    Tour,
    TourCategory,
    TourFAQ,
    TourFAQTranslation,
    TourItineraryDay,
    TourItineraryDayTranslation,
    TourMedia,
    TourTranslation,
)


class TourTranslationInline(admin.TabularInline):
    model = TourTranslation
    extra = 0


class TourMediaInline(admin.TabularInline):
    model = TourMedia
    extra = 0


class TourItineraryDayTranslationInline(admin.TabularInline):
    model = TourItineraryDayTranslation
    extra = 0


@admin.register(TourItineraryDay)
class TourItineraryDayAdmin(admin.ModelAdmin):
    list_display = ("tour", "day_number", "order")
    list_filter = ("tour",)
    inlines = [TourItineraryDayTranslationInline]


class TourFAQTranslationInline(admin.TabularInline):
    model = TourFAQTranslation
    extra = 0


@admin.register(TourFAQ)
class TourFAQAdmin(admin.ModelAdmin):
    list_display = ("tour", "order", "id")
    list_filter = ("tour",)
    inlines = [TourFAQTranslationInline]


@admin.register(AvailabilityRule)
class AvailabilityRuleAdmin(admin.ModelAdmin):
    list_display = ("tour", "season_start", "season_end", "available_weekdays", "is_active")
    list_filter = ("tour", "is_active")


@admin.register(AvailabilityException)
class AvailabilityExceptionAdmin(admin.ModelAdmin):
    list_display = ("tour", "date", "is_available", "note")
    list_filter = ("tour", "is_available")
    search_fields = ("tour__slug", "note")


@admin.register(Tour)
class TourAdmin(admin.ModelAdmin):
    list_display = ("slug", "category", "duration_days", "difficulty", "currency", "is_published", "updated_at")
    list_filter = ("category", "difficulty", "is_published")
    search_fields = ("slug",)
    prepopulated_fields = {"slug": ("slug",)}
    inlines = [TourTranslationInline, TourMediaInline]


@admin.register(TourCategory)
class TourCategoryAdmin(admin.ModelAdmin):
    list_display = ("slug", "order", "is_active")
    list_filter = ("is_active",)
    search_fields = ("slug",)