from django.urls import path
from . import views

urlpatterns = [
    # Services
    path('services/', views.ServiceListView.as_view(), name='service-list'),
    path('services/<int:pk>/', views.ServiceDetailView.as_view(), name='service-detail'),

    # Projects
    path('projects/', views.ProjectListView.as_view(), name='project-list'),
    path('projects/<int:pk>/', views.ProjectDetailView.as_view(), name='project-detail'),

    # Testimonials
    path('testimonials/', views.TestimonialListView.as_view(), name='testimonial-list'),

    # Blog
    path('blog/', views.BlogPostListView.as_view(), name='blog-list'),
    path('blog/<slug:slug>/', views.BlogPostDetailView.as_view(), name='blog-detail'),

    # Enquiry
    path('enquiry/', views.EnquiryCreateView.as_view(), name='enquiry-create'),

    # Stats
    path('stats/', views.stats_view, name='stats'),
]
