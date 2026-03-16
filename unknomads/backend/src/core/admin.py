from __future__ import annotations

from django.contrib import admin

from core.models import FounderStory, HomeGalleryItem, Review, SiteSettings


@admin.register(SiteSettings)
class SiteSettingsAdmin(admin.ModelAdmin):
    list_display = ("company_name", "default_currency", "whatsapp_phone", "updated_at")

    def has_add_permission(self, request) -> bool:  # type: ignore[override]
        return SiteSettings.objects.count() == 0


@admin.register(FounderStory)
class FounderStoryAdmin(admin.ModelAdmin):
    list_display = ("title", "updated_at")

    def has_add_permission(self, request) -> bool:  # type: ignore[override]
        return FounderStory.objects.count() == 0


@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ("author", "role", "rating", "order", "is_published")
    list_filter = ("is_published", "rating")
    search_fields = ("author", "role", "text")


@admin.register(HomeGalleryItem)
class HomeGalleryItemAdmin(admin.ModelAdmin):
    list_display = ("title", "label", "variant", "order", "is_published")
    list_filter = ("variant", "is_published")
    search_fields = ("title", "label", "text")