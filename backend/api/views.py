from rest_framework import generics, status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.db.models import Q
from .models import Service, Project, Testimonial, BlogPost, Enquiry
from .serializers import (
    ServiceSerializer, ProjectSerializer, ProjectListSerializer,
    TestimonialSerializer, BlogPostSerializer, EnquirySerializer
)


# ── Services ─────────────────────────────────────────────────────────
class ServiceListView(generics.ListAPIView):
    serializer_class = ServiceSerializer

    def get_queryset(self):
        qs = Service.objects.all()
        category = self.request.query_params.get('category')
        featured = self.request.query_params.get('featured')
        if category:
            qs = qs.filter(category=category)
        if featured:
            qs = qs.filter(is_featured=True)
        return qs


class ServiceDetailView(generics.RetrieveAPIView):
    queryset = Service.objects.all()
    serializer_class = ServiceSerializer


# ── Projects ─────────────────────────────────────────────────────────
class ProjectListView(generics.ListAPIView):
    serializer_class = ProjectListSerializer

    def get_queryset(self):
        qs = Project.objects.all()
        style = self.request.query_params.get('style')
        room_type = self.request.query_params.get('room_type')
        featured = self.request.query_params.get('featured')
        search = self.request.query_params.get('search')

        if style:
            qs = qs.filter(style=style)
        if room_type:
            qs = qs.filter(room_type=room_type)
        if featured:
            qs = qs.filter(is_featured=True)
        if search:
            qs = qs.filter(Q(title__icontains=search) | Q(location__icontains=search))
        return qs


class ProjectDetailView(generics.RetrieveAPIView):
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer


# ── Testimonials ──────────────────────────────────────────────────────
class TestimonialListView(generics.ListAPIView):
    serializer_class = TestimonialSerializer

    def get_queryset(self):
        qs = Testimonial.objects.all()
        featured = self.request.query_params.get('featured')
        if featured:
            qs = qs.filter(is_featured=True)
        return qs


# ── Blog ──────────────────────────────────────────────────────────────
class BlogPostListView(generics.ListAPIView):
    serializer_class = BlogPostSerializer

    def get_queryset(self):
        qs = BlogPost.objects.filter(is_published=True)
        tag = self.request.query_params.get('tag')
        if tag:
            qs = qs.filter(tag=tag)
        return qs


class BlogPostDetailView(generics.RetrieveAPIView):
    queryset = BlogPost.objects.filter(is_published=True)
    serializer_class = BlogPostSerializer
    lookup_field = 'slug'


# ── Enquiry ───────────────────────────────────────────────────────────
class EnquiryCreateView(generics.CreateAPIView):
    queryset = Enquiry.objects.all()
    serializer_class = EnquirySerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        return Response(
            {
                "success": True,
                "message": "Thank you! We'll be in touch within 24 hours.",
                "data": serializer.data
            },
            status=status.HTTP_201_CREATED
        )


# ── Dashboard Stats ───────────────────────────────────────────────────
@api_view(['GET'])
def stats_view(request):
    return Response({
        'total_projects': Project.objects.count(),
        'total_services': Service.objects.count(),
        'total_testimonials': Testimonial.objects.count(),
        'total_enquiries': Enquiry.objects.count(),
        'featured_projects': Project.objects.filter(is_featured=True).count(),
    })
