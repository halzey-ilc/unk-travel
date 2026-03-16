from __future__ import annotations

from django.db import models


class SiteSettings(models.Model):
    """
    Singleton-ish settings model.
    Keep exactly one row; admin enforces this via UI guidance.
    """

    company_name = models.CharField(max_length=120, default="Unknomads")
    whatsapp_phone = models.CharField(
        max_length=32,
        help_text="International format, digits only recommended. Example: 996XXXXXXXXX",
        blank=True,
        default="",
    )
    default_currency = models.CharField(max_length=8, default="USD")
    instagram_url = models.URLField(blank=True, default="")
    whatsapp_url = models.URLField(blank=True, default="")
    seo_default_title = models.CharField(max_length=180, blank=True, default="")
    seo_default_description = models.CharField(max_length=300, blank=True, default="")

    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Site settings"
        verbose_name_plural = "Site settings"

    def __str__(self) -> str:
        return "Site settings"


class Review(models.Model):
    author = models.CharField(max_length=120)
    role = models.CharField(max_length=180, blank=True, default="")
    text = models.TextField()
    rating = models.PositiveSmallIntegerField(default=5)
    order = models.PositiveIntegerField(default=0)
    is_published = models.BooleanField(default=True)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self) -> str:
        return self.author


class HomeGalleryItem(models.Model):
    class Variant(models.TextChoices):
        DEFAULT = "default", "Default"
        TALL = "tall", "Tall"
        LIGHT = "light", "Light"

    label = models.CharField(max_length=80)
    title = models.CharField(max_length=180)
    text = models.TextField(blank=True, default="")
    image = models.ImageField(upload_to="home/gallery/", blank=True, null=True)
    variant = models.CharField(
        max_length=16, choices=Variant.choices, default=Variant.DEFAULT
    )
    order = models.PositiveIntegerField(default=0)
    is_published = models.BooleanField(default=True)

    class Meta:
        ordering = ["order", "id"]
        verbose_name = "Home gallery item"
        verbose_name_plural = "Home gallery items"

    def __str__(self) -> str:
        return self.title


class FounderStory(models.Model):
    title = models.CharField(max_length=220)
    intro = models.TextField()
    body = models.TextField(blank=True, default="")
    point_one = models.CharField(max_length=220, blank=True, default="")
    point_two = models.CharField(max_length=220, blank=True, default="")
    point_three = models.CharField(max_length=220, blank=True, default="")
    image = models.ImageField(upload_to="home/founder/", blank=True, null=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Founder story"
        verbose_name_plural = "Founder story"

    def __str__(self) -> str:
        return self.title