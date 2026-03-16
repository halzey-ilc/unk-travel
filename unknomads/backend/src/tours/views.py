from __future__ import annotations

from typing import Any

from django.utils.dateparse import parse_date
from rest_framework import generics, status
from rest_framework.request import Request
from rest_framework.response import Response
from rest_framework.views import APIView

from core.models import FounderStory, HomeGalleryItem, Review, SiteSettings
from tours.models import Tour, TourCategory
from tours.serializers import (
    HomeContentSerializer,
    SiteSettingsSerializer,
    TourCategorySerializer,
    TourDetailSerializer,
    TourListSerializer,
)
from tours.services import get_availability


class SettingsView(generics.RetrieveAPIView):
    serializer_class = SiteSettingsSerializer

    def get_object(self) -> SiteSettings:
        obj = SiteSettings.objects.first()
        if obj is None:
            obj = SiteSettings.objects.create(
                company_name="Unknomads",
                whatsapp_phone="",
                default_currency="USD",
            )
        return obj


class HomeContentView(APIView):
    def get(self, request: Request) -> Response:
        reviews = Review.objects.filter(is_published=True).order_by("order", "id")
        gallery = HomeGalleryItem.objects.filter(is_published=True).order_by("order", "id")
        founder_story = FounderStory.objects.first()

        serializer = HomeContentSerializer(
            {
                "reviews": reviews,
                "gallery": gallery,
                "founder_story": founder_story,
            }
        )
        return Response(serializer.data)


class CategoryListView(generics.ListAPIView):
    queryset = TourCategory.objects.filter(is_active=True).order_by("order", "slug")
    serializer_class = TourCategorySerializer


class TourListView(generics.ListAPIView):
    serializer_class = TourListSerializer

    def get_queryset(self):
        queryset = (
            Tour.objects.filter(is_published=True)
            .select_related("category")
            .prefetch_related("translations")
            .order_by("-updated_at", "slug")
        )

        category = (self.request.query_params.get("category") or "").strip()
        if category:
            queryset = queryset.filter(category__slug=category)

        return queryset


class TourDetailView(generics.RetrieveAPIView):
    serializer_class = TourDetailSerializer
    lookup_field = "slug"

    def get_queryset(self):
        return (
            Tour.objects.filter(is_published=True)
            .select_related("category")
            .prefetch_related(
                "translations",
                "media",
                "itinerary__translations",
                "faqs__translations",
            )
        )


class TourAvailabilityView(APIView):
    def get(self, request: Request, slug: str) -> Response:
        tour = Tour.objects.filter(is_published=True, slug=slug).first()
        if tour is None:
            return Response({"detail": "Not found"}, status=status.HTTP_404_NOT_FOUND)

        start_raw = request.query_params.get("from")
        end_raw = request.query_params.get("to")
        start = parse_date(start_raw or "")
        end = parse_date(end_raw or "")

        if start is None or end is None:
            return Response(
                {"detail": "Query params 'from' and 'to' must be YYYY-MM-DD"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        days = get_availability(tour=tour, start=start, end=end)
        payload: list[dict[str, Any]] = [
            {"date": item.day.isoformat(), "available": item.available} for item in days
        ]
        return Response(
            {
                "slug": tour.slug,
                "from": start.isoformat(),
                "to": end.isoformat(),
                "days": payload,
            }
        )


# how to creathe