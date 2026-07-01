from django.contrib import admin
from .models import Service, Project, ProjectImage, Testimonial, BlogPost, Enquiry


class ProjectImageInline(admin.TabularInline):
    model = ProjectImage
    extra = 1


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ['title', 'category', 'is_featured', 'order']
    list_filter = ['category', 'is_featured']
    search_fields = ['title']
    list_editable = ['is_featured', 'order']


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ['title', 'location', 'style', 'room_type', 'year_completed', 'is_featured']
    list_filter = ['style', 'room_type', 'is_featured', 'year_completed']
    search_fields = ['title', 'location']
    list_editable = ['is_featured']
    inlines = [ProjectImageInline]


@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ['client_name', 'rating', 'location', 'is_featured', 'created_at']
    list_filter = ['rating', 'is_featured']
    list_editable = ['is_featured']


@admin.register(BlogPost)
class BlogPostAdmin(admin.ModelAdmin):
    list_display = ['title', 'tag', 'author', 'is_published', 'published_at']
    list_filter = ['tag', 'is_published']
    search_fields = ['title', 'content']
    prepopulated_fields = {'slug': ('title',)}
    list_editable = ['is_published']


@admin.register(Enquiry)
class EnquiryAdmin(admin.ModelAdmin):
    list_display = ['name', 'email', 'phone', 'project_type', 'budget_range', 'status', 'submitted_at']
    list_filter = ['status', 'budget_range', 'project_type']
    search_fields = ['name', 'email', 'phone']
    list_editable = ['status']
    readonly_fields = ['submitted_at']
