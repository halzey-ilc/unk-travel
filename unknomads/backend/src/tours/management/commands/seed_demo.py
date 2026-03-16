from __future__ import annotations

from dataclasses import dataclass

from django.core.management.base import BaseCommand

from core.models import FounderStory, HomeGalleryItem, Review, SiteSettings
from tours.models import AvailabilityRule, Tour, TourCategory, TourTranslation


@dataclass(frozen=True)
class TranslationSeed:
    lang: str
    title: str
    short_description: str
    description: str
    highlights: str
    what_included: str
    what_not_included: str


@dataclass(frozen=True)
class TourSeed:
    category_slug: str
    slug: str
    duration_days: int
    difficulty: str
    base_price: str
    translations: list[TranslationSeed]


class Command(BaseCommand):
    help = "Seed demo content for Unknomads"

    def handle(self, *args, **options) -> None:
        settings, _ = SiteSettings.objects.get_or_create(
            id=1,
            defaults={
                "company_name": "Unknomads",
                "whatsapp_phone": "996700000000",
                "default_currency": "USD",
                "instagram_url": "https://instagram.com/unknomads",
                "seo_default_title": "Unknomads — Kyrgyzstan tours",
                "seo_default_description": "Adventure tours across Kyrgyzstan.",
            },
        )

        settings.company_name = "Unknomads"
        settings.default_currency = "USD"
        if not settings.whatsapp_phone:
            settings.whatsapp_phone = "996700000000"
        settings.save()

        FounderStory.objects.update_or_create(
            id=1,
            defaults={
                "title": "A brand built to make Kyrgyzstan feel more reachable.",
                "intro": (
                    "Unknomads is positioned as a modern travel brand for people who want "
                    "stunning routes, clear structure and direct communication."
                ),
                "body": (
                    "The goal is not only to show tours, but to create confidence from the "
                    "first screen. This block can later be replaced with the real founder "
                    "story, mission and team background."
                ),
                "point_one": "Premium visual identity for international travelers",
                "point_two": "Direct WhatsApp conversion instead of heavy booking flow",
                "point_three": "Flexible multilingual presentation for DE / EN / RU audiences",
            },
        )

        review_seeds = [
            {
                "author": "Anna Müller",
                "role": "Traveler from Germany",
                "text": (
                    "The site feels clear and premium, and the route planning flow is simple. "
                    "Picking a date and sending the request through WhatsApp is very convenient."
                ),
                "rating": 5,
                "order": 1,
            },
            {
                "author": "James Carter",
                "role": "Traveler from the United Kingdom",
                "text": (
                    "Exactly the kind of structure I expect from a serious travel company: "
                    "strong tour pages, clear highlights and fast communication."
                ),
                "rating": 5,
                "order": 2,
            },
            {
                "author": "Aruzhan S.",
                "role": "Traveler from Central Asia",
                "text": (
                    "Very easy to browse, beautiful visual style and no clutter. "
                    "I could understand the route and contact the team right away."
                ),
                "rating": 5,
                "order": 3,
            },
        ]
        for item in review_seeds:
            Review.objects.update_or_create(
                author=item["author"],
                defaults={
                    "role": item["role"],
                    "text": item["text"],
                    "rating": item["rating"],
                    "order": item["order"],
                    "is_published": True,
                },
            )

        gallery_seeds = [
            {
                "label": "Alpine escapes",
                "title": "Lakes, passes and highland silence.",
                "text": (
                    "Showcase the most cinematic landscapes here: Song-Kul, mountain valleys, "
                    "yurts and open roads across Kyrgyzstan."
                ),
                "variant": "tall",
                "order": 1,
            },
            {
                "label": "Culture",
                "title": "Nomadic atmosphere with modern planning.",
                "text": (
                    "Blend authentic travel experiences with a modern booking flow and "
                    "premium visual identity."
                ),
                "variant": "light",
                "order": 2,
            },
            {
                "label": "Adventure",
                "title": "Routes built for discovery and trust.",
                "text": (
                    "Strong structure makes the offer easier to understand and increases "
                    "confidence before contact."
                ),
                "variant": "default",
                "order": 3,
            },
        ]
        for item in gallery_seeds:
            HomeGalleryItem.objects.update_or_create(
                title=item["title"],
                defaults={
                    "label": item["label"],
                    "text": item["text"],
                    "variant": item["variant"],
                    "order": item["order"],
                    "is_published": True,
                },
            )

        categories = [
            ("day-tours", 1),
            ("multi-day", 2),
            ("trekking", 3),
        ]
        for slug, order in categories:
            TourCategory.objects.update_or_create(
                slug=slug,
                defaults={
                    "order": order,
                    "is_active": True,
                },
            )

        tours = [
            TourSeed(
                category_slug="day-tours",
                slug="ala-archa-tour",
                duration_days=1,
                difficulty="easy",
                base_price="120.00",
                translations=[
                    TranslationSeed(
                        lang="en",
                        title="Ala Archa National Park Tour",
                        short_description="A scenic full-day escape from Bishkek into alpine landscapes.",
                        description=(
                            "Spend a full day in Ala Archa National Park with mountain views, fresh air "
                            "and an easy adventure format suitable for most travelers."
                        ),
                        highlights="Mountain valley\nRiver views\nEasy hiking\nFast access from Bishkek",
                        what_included="Guide service\nTransport\nRoute planning",
                        what_not_included="Personal expenses\nTravel insurance",
                    ),
                    TranslationSeed(
                        lang="ru",
                        title="Тур в национальный парк Ала-Арча",
                        short_description="Живописная однодневная поездка из Бишкека в горы.",
                        description=(
                            "Однодневное путешествие в Ала-Арчу с красивыми видами, свежим воздухом "
                            "и легким форматом маршрута для большинства туристов."
                        ),
                        highlights="Горная долина\nВиды на реку\nЛегкий трекинг\nБыстрый выезд из Бишкека",
                        what_included="Услуги гида\nТранспорт\nПланирование маршрута",
                        what_not_included="Личные расходы\nСтраховка",
                    ),
                    TranslationSeed(
                        lang="de",
                        title="Tour in den Ala-Archa-Nationalpark",
                        short_description="Ein malerischer Tagesausflug von Bischkek in alpine Landschaften.",
                        description=(
                            "Ein ganzer Tag im Ala-Archa-Nationalpark mit Bergpanorama, frischer Luft "
                            "und einem leichten Abenteuerformat für die meisten Reisenden."
                        ),
                        highlights="Gebirgstal\nFlusslandschaft\nLeichte Wanderung\nSchnell von Bischkek erreichbar",
                        what_included="Guide\nTransport\nRoutenplanung",
                        what_not_included="Persönliche Ausgaben\nReiseversicherung",
                    ),
                ],
            ),
            TourSeed(
                category_slug="multi-day",
                slug="song-kul-yurt-experience",
                duration_days=2,
                difficulty="medium",
                base_price="290.00",
                translations=[
                    TranslationSeed(
                        lang="en",
                        title="Song-Kul Yurt Experience",
                        short_description="A multi-day journey to alpine lake landscapes and nomadic life.",
                        description=(
                            "Travel to Song-Kul, stay near the lake and enjoy a calm high-altitude "
                            "experience with open panoramas and nomadic atmosphere."
                        ),
                        highlights="Yurt stay\nAlpine lake\nNomadic culture\nWide open landscapes",
                        what_included="Guide service\nTransport\nAccommodation in yurt camp",
                        what_not_included="Personal expenses\nInsurance",
                    ),
                    TranslationSeed(
                        lang="ru",
                        title="Юртовый тур на Сон-Куль",
                        short_description="Многодневная поездка к альпийскому озеру и кочевой культуре.",
                        description=(
                            "Поездка на Сон-Куль с проживанием рядом с озером, красивыми панорамами "
                            "и атмосферой кочевой жизни."
                        ),
                        highlights="Проживание в юрте\nАльпийское озеро\nКочевая культура\nШирокие пейзажи",
                        what_included="Услуги гида\nТранспорт\nПроживание в юртовом лагере",
                        what_not_included="Личные расходы\nСтраховка",
                    ),
                    TranslationSeed(
                        lang="de",
                        title="Song-Kul Jurten-Erlebnis",
                        short_description="Eine mehrtägige Reise zu alpinen Seen und nomadischer Kultur.",
                        description=(
                            "Reise zum Song-Kul-See, übernachte nahe am Wasser und erlebe "
                            "weite Landschaften in einer authentischen nomadischen Umgebung."
                        ),
                        highlights="Jurtenübernachtung\nAlpiner See\nNomadenkultur\nWeite Landschaften",
                        what_included="Guide\nTransport\nUnterkunft im Jurtenlager",
                        what_not_included="Persönliche Ausgaben\nVersicherung",
                    ),
                ],
            ),
            TourSeed(
                category_slug="trekking",
                slug="konorchek-canyon-hike",
                duration_days=1,
                difficulty="medium",
                base_price="140.00",
                translations=[
                    TranslationSeed(
                        lang="en",
                        title="Konorchek Canyon Hike",
                        short_description="A dramatic canyon route with red formations and an active walk.",
                        description=(
                            "Discover the unique landscape of Konorchek Canyon on a one-day route "
                            "ideal for travelers who want more movement and bold scenery."
                        ),
                        highlights="Red canyon views\nActive route\nDay adventure\nGreat photo spots",
                        what_included="Guide service\nTransport\nRoute planning",
                        what_not_included="Meals\nInsurance",
                    ),
                    TranslationSeed(
                        lang="ru",
                        title="Поход в каньон Кёк-Мойнок / Конорчек",
                        short_description="Яркий каньонный маршрут с активной прогулкой и красивыми видами.",
                        description=(
                            "Однодневный маршрут в каньон Конорчек для туристов, которым нужен "
                            "более активный формат и эффектные природные ландшафты."
                        ),
                        highlights="Красные каньоны\nАктивный маршрут\nОднодневное приключение\nФотолокации",
                        what_included="Услуги гида\nТранспорт\nПланирование маршрута",
                        what_not_included="Питание\nСтраховка",
                    ),
                    TranslationSeed(
                        lang="de",
                        title="Konorchek-Canyon-Wanderung",
                        short_description="Eine eindrucksvolle Canyon-Route mit roten Felsformationen.",
                        description=(
                            "Entdecke die besondere Landschaft des Konorchek-Canyons auf einer "
                            "Tagesroute für Reisende, die aktive Bewegung und markante Natur suchen."
                        ),
                        highlights="Rote Canyonlandschaft\nAktive Route\nTagesabenteuer\nFotospots",
                        what_included="Guide\nTransport\nRoutenplanung",
                        what_not_included="Mahlzeiten\nVersicherung",
                    ),
                ],
            ),
        ]

        for item in tours:
            category = TourCategory.objects.get(slug=item.category_slug)

            tour, _ = Tour.objects.update_or_create(
                slug=item.slug,
                defaults={
                    "category": category,
                    "duration_days": item.duration_days,
                    "difficulty": item.difficulty,
                    "base_price": item.base_price,
                    "currency": "USD",
                    "is_published": True,
                },
            )

            for tr in item.translations:
                TourTranslation.objects.update_or_create(
                    tour=tour,
                    lang=tr.lang,
                    defaults={
                        "title": tr.title,
                        "short_description": tr.short_description,
                        "description": tr.description,
                        "highlights": tr.highlights,
                        "what_included": tr.what_included,
                        "what_not_included": tr.what_not_included,
                    },
                )

            AvailabilityRule.objects.update_or_create(
                tour=tour,
                season_start="2026-04-01",
                season_end="2026-10-31",
                defaults={
                    "available_weekdays": "0,1,2,3,4,5,6",
                    "min_people": 1,
                    "max_people": 12,
                    "is_active": True,
                },
            )

        self.stdout.write(self.style.SUCCESS("Demo data created successfully."))