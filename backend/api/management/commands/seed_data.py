from django.core.management.base import BaseCommand
from api.models import Service, Project, Testimonial, BlogPost


class Command(BaseCommand):
    help = 'Seed the database with sample data'

    def handle(self, *args, **options):
        self.stdout.write('Seeding data...')

        # Services
        services = [
            {
                'title': 'Residential Interior Design',
                'description': 'Transform your home into a personalised sanctuary. We craft living spaces that reflect your personality — from initial concept to final styling, every detail considered.',
                'category': 'residential',
                'icon': '🏠',
                'is_featured': True,
                'order': 1,
            },
            {
                'title': 'Commercial & Office Spaces',
                'description': 'Environments that inspire productivity and impress clients. We design offices, showrooms, and retail spaces that reinforce your brand identity.',
                'category': 'commercial',
                'icon': '🏢',
                'is_featured': True,
                'order': 2,
            },
            {
                'title': 'Hospitality Design',
                'description': 'Hotels, restaurants, and clubs that leave a lasting impression. We bring warmth, luxury, and functionality together in every hospitality project.',
                'category': 'hospitality',
                'icon': '🏨',
                'is_featured': True,
                'order': 3,
            },
            {
                'title': 'Renovation & Remodelling',
                'description': 'Breathe new life into existing spaces without the hassle. Our renovation service handles everything — from demolition planning to final finishes.',
                'category': 'renovation',
                'icon': '🔨',
                'is_featured': False,
                'order': 4,
            },
            {
                'title': '3D Visualisation & Planning',
                'description': 'See your space before a single nail is hammered. We create photo-realistic 3D renders and detailed floor plans so you can approve every element upfront.',
                'category': 'residential',
                'icon': '🎨',
                'is_featured': False,
                'order': 5,
            },
            {
                'title': 'Furniture & Décor Sourcing',
                'description': 'Access to exclusive furniture, art, and décor pieces curated from the finest makers across India and internationally. We handle procurement and styling.',
                'category': 'residential',
                'icon': '🛋️',
                'is_featured': False,
                'order': 6,
            },
        ]
        for s in services:
            Service.objects.get_or_create(title=s['title'], defaults=s)

        # Projects
        projects = [
            {
                'title': 'The Obsidian Penthouse',
                'location': 'Chennai, Tamil Nadu',
                'style': 'luxury',
                'room_type': 'full',
                'description': 'A 4,200 sq ft penthouse redesigned around the client\'s art collection. Dark marble, brushed bronze fixtures, and bespoke joinery define this dramatic residence.',
                'area_sqft': 4200,
                'duration_weeks': 24,
                'year_completed': 2024,
                'is_featured': True,
            },
            {
                'title': 'Sage & Stone Villa',
                'location': 'Coimbatore, Tamil Nadu',
                'style': 'contemporary',
                'room_type': 'full',
                'description': 'A sprawling family villa blending contemporary lines with warm natural textures. Handcrafted stone walls meet seamless indoor-outdoor living.',
                'area_sqft': 6000,
                'duration_weeks': 36,
                'year_completed': 2024,
                'is_featured': True,
            },
            {
                'title': 'Velvet Suite Living Room',
                'location': 'Madurai, Tamil Nadu',
                'style': 'luxury',
                'room_type': 'living',
                'description': 'A living room that redefines dark luxury — rich velvet seating, custom bronze shelving, and a statement fireplace wall in honed black granite.',
                'area_sqft': 800,
                'duration_weeks': 8,
                'year_completed': 2023,
                'is_featured': True,
            },
            {
                'title': 'The Ivory Kitchen',
                'location': 'Bengaluru, Karnataka',
                'style': 'minimalist',
                'room_type': 'kitchen',
                'description': 'A minimalist chef\'s kitchen with handleless cabinetry in matte bone white, Calacatta marble counters, and concealed appliances for a seamless aesthetic.',
                'area_sqft': 400,
                'duration_weeks': 6,
                'year_completed': 2023,
                'is_featured': False,
            },
            {
                'title': 'Noir Office, Nungambakkam',
                'location': 'Chennai, Tamil Nadu',
                'style': 'industrial',
                'room_type': 'office',
                'description': 'A 3,000 sq ft technology firm office with exposed concrete ceilings, smoked-glass meeting pods, and dramatic pendant lighting throughout.',
                'area_sqft': 3000,
                'duration_weeks': 14,
                'year_completed': 2023,
                'is_featured': False,
            },
            {
                'title': 'The Bronze Bedroom',
                'location': 'Trichy, Tamil Nadu',
                'style': 'luxury',
                'room_type': 'bedroom',
                'description': 'A master bedroom in deep charcoal and antique bronze, with a custom upholstered headboard wall, integrated wardrobe, and spa-style ensuite.',
                'area_sqft': 600,
                'duration_weeks': 10,
                'year_completed': 2024,
                'is_featured': False,
            },
        ]
        for p in projects:
            Project.objects.get_or_create(title=p['title'], defaults=p)

        # Testimonials
        testimonials = [
            {
                'client_name': 'Rajesh Subramaniam',
                'client_role': 'Entrepreneur',
                'location': 'Chennai',
                'message': 'They transformed our penthouse beyond anything we imagined. Every room feels like a statement — luxurious yet deeply personal. The attention to detail is extraordinary.',
                'rating': 5,
                'is_featured': True,
            },
            {
                'client_name': 'Kavitha Ramachandran',
                'client_role': 'Architect',
                'location': 'Coimbatore',
                'message': 'As a fellow design professional, I had high expectations. My Website Design exceeded all of them. Their material sourcing and spatial planning is genuinely world-class.',
                'rating': 5,
                'is_featured': True,
            },
            {
                'client_name': 'Arjun & Priya Nair',
                'client_role': 'Homeowners',
                'location': 'Madurai',
                'message': 'The process was completely stress-free. We shared our vision and they delivered something even better. Our living room is now our favourite place in the world.',
                'rating': 5,
                'is_featured': True,
            },
            {
                'client_name': 'Santhosh Krishnan',
                'client_role': 'CEO, TechWave',
                'location': 'Chennai',
                'message': 'Our office redesign improved employee morale and client impressions overnight. Worth every rupee — and the team was professional and on-time throughout.',
                'rating': 5,
                'is_featured': True,
            },
        ]
        for t in testimonials:
            Testimonial.objects.get_or_create(client_name=t['client_name'], defaults=t)

        # Blog posts
        posts = [
            {
                'title': '5 Dark Luxury Trends Dominating Indian Interiors in 2024',
                'slug': 'dark-luxury-trends-2024',
                'excerpt': 'From obsidian marble to brushed bronze fixtures, dark luxury is redefining premium interiors across India. Here\'s what the best designers are specifying right now.',
                'content': 'Dark luxury is no longer niche — it\'s mainstream premium. Here are the five materials and palettes we\'re seeing in every top-tier project this year...',
                'tag': 'trends',
                'author': 'My Website Design Team',
                'read_time_minutes': 6,
                'is_published': True,
            },
            {
                'title': 'Before & After: The Obsidian Penthouse Transformation',
                'slug': 'obsidian-penthouse-before-after',
                'excerpt': 'What does a 4,200 sq ft penthouse look like before and after 24 weeks with our team? The results are dramatic — and deeply personal.',
                'content': 'When our clients first called us, the penthouse was a blank canvas of white walls and generic finishes. Today it\'s a living artwork...',
                'tag': 'before-after',
                'author': 'My Website Design Team',
                'read_time_minutes': 8,
                'is_published': True,
            },
            {
                'title': 'How to Choose the Right Interior Designer for Your Home',
                'slug': 'how-to-choose-interior-designer',
                'excerpt': 'Not all interior designers are the same. Here\'s a practical guide to finding the right creative partner — and the questions every client should ask.',
                'content': 'Choosing an interior designer is one of the most important decisions you\'ll make for your home. Your home is personal — your designer should understand that...',
                'tag': 'design-tips',
                'author': 'My Website Design Team',
                'read_time_minutes': 5,
                'is_published': True,
            },
        ]
        for p in posts:
            BlogPost.objects.get_or_create(slug=p['slug'], defaults=p)

        self.stdout.write(self.style.SUCCESS('✅ Sample data seeded successfully!'))
