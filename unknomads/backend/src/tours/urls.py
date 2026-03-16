from __future__ import annotations

from django.urls import path

from tours.views import (
    CategoryListView,
    HomeContentView,
    SettingsView,
    TourAvailabilityView,
    TourDetailView,
    TourListView,
)

urlpatterns = [
    path("settings", SettingsView.as_view(), name="settings"),
    path("home-content", HomeContentView.as_view(), name="home-content"),
    path("categories", CategoryListView.as_view(), name="categories"),
    path("tours", TourListView.as_view(), name="tours-list"),
    path("tours/<slug:slug>", TourDetailView.as_view(), name="tours-detail"),
    path(
        "tours/<slug:slug>/availability",
        TourAvailabilityView.as_view(),
        name="tours-availability",
    ),
]