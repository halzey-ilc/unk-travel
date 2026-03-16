from __future__ import annotations

from rest_framework import serializers

from core.models import FounderStory, HomeGalleryItem, Review, SiteSettings
from tours.models import (
    Tour,
    TourCategory,
    TourFAQ,
    TourFAQTranslation,
    TourItineraryDay,
    TourItineraryDayTranslation,
    TourMedia,
    TourTranslation,
)


class SiteSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = SiteSettings
        fields = [
            "company_name",
            "whatsapp_phone",
            "default_currency",
            "instagram_url",
            "whatsapp_url",
            "seo_default_title",
            "seo_default_description",
        ]


class ReviewSerializer(serializers.ModelSerializer):
    class Meta:
        model = Review
        fields = ["author", "role", "text", "rating", "order"]


class HomeGalleryItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = HomeGalleryItem
        fields = ["label", "title", "text", "image", "variant", "order"]


class FounderStorySerializer(serializers.ModelSerializer):
    class Meta:
        model = FounderStory
        fields = [
            "title",
            "intro",
            "body",
            "point_one",
            "point_two",
            "point_three",
            "image",
        ]


class HomeContentSerializer(serializers.Serializer):
    reviews = ReviewSerializer(many=True)
    gallery = HomeGalleryItemSerializer(many=True)
    founder_story = FounderStorySerializer(allow_null=True)


class TourCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = TourCategory
        fields = ["slug", "order"]


class TourMediaSerializer(serializers.ModelSerializer):
    class Meta:
        model = TourMedia
        fields = ["file", "alt", "order"]


class TourTranslationSerializer(serializers.ModelSerializer):
    class Meta:
        model = TourTranslation
        fields = [
            "lang",
            "title",
            "short_description",
            "description",
            "highlights",
            "what_included",
            "what_not_included",
        ]


class TourItineraryDayTranslationSerializer(serializers.ModelSerializer):
    class Meta:
        model = TourItineraryDayTranslation
        fields = ["lang", "title", "description"]


class TourItineraryDaySerializer(serializers.ModelSerializer):
    translations = TourItineraryDayTranslationSerializer(many=True)

    class Meta:
        model = TourItineraryDay
        fields = ["day_number", "order", "translations"]


class TourFAQTranslationSerializer(serializers.ModelSerializer):
    class Meta:
        model = TourFAQTranslation
        fields = ["lang", "question", "answer"]


class TourFAQSerializer(serializers.ModelSerializer):
    translations = TourFAQTranslationSerializer(many=True)

    class Meta:
        model = TourFAQ
        fields = ["order", "translations"]


class TourListSerializer(serializers.ModelSerializer):
    category = TourCategorySerializer()
    translations = TourTranslationSerializer(many=True)
    cover_image = serializers.ImageField(required=False, allow_null=True)

    class Meta:
        model = Tour
        fields = [
            "slug",
            "category",
            "duration_days",
            "difficulty",
            "base_price",
            "currency",
            "cover_image",
            "translations",
        ]


class TourDetailSerializer(serializers.ModelSerializer):
    category = TourCategorySerializer()
    translations = TourTranslationSerializer(many=True)
    media = TourMediaSerializer(many=True)
    itinerary = TourItineraryDaySerializer(many=True)
    faqs = TourFAQSerializer(many=True)
    cover_image = serializers.ImageField(required=False, allow_null=True)

    class Meta:
        model = Tour
        fields = [
            "slug",
            "category",
            "duration_days",
            "difficulty",
            "base_price",
            "currency",
            "cover_image",
            "translations",
            "media",
            "itinerary",
            "faqs",
        ]