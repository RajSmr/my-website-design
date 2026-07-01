from django.db import models


class Service(models.Model):
    CATEGORY_CHOICES = [
        ('residential', 'Residential'),
        ('commercial', 'Commercial'),
        ('hospitality', 'Hospitality'),
        ('renovation', 'Renovation'),
    ]
    title = models.CharField(max_length=200)
    description = models.TextField()
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES, default='residential')
    icon = models.CharField(max_length=100, blank=True, help_text='Icon class or emoji')
    price_starting_from = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    is_featured = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['order', 'created_at']

    def __str__(self):
        return self.title


class Project(models.Model):
    STYLE_CHOICES = [
        ('contemporary', 'Contemporary'),
        ('minimalist', 'Minimalist'),
        ('luxury', 'Luxury'),
        ('industrial', 'Industrial'),
        ('classic', 'Classic'),
        ('eclectic', 'Eclectic'),
    ]
    ROOM_CHOICES = [
        ('living', 'Living Room'),
        ('bedroom', 'Bedroom'),
        ('kitchen', 'Kitchen'),
        ('bathroom', 'Bathroom'),
        ('office', 'Home Office'),
        ('commercial', 'Commercial Space'),
        ('full', 'Full Home'),
    ]
    title = models.CharField(max_length=200)
    location = models.CharField(max_length=200)
    style = models.CharField(max_length=50, choices=STYLE_CHOICES)
    room_type = models.CharField(max_length=50, choices=ROOM_CHOICES)
    description = models.TextField()
    area_sqft = models.PositiveIntegerField(null=True, blank=True)
    duration_weeks = models.PositiveIntegerField(null=True, blank=True)
    year_completed = models.PositiveIntegerField(null=True, blank=True)
    cover_image = models.ImageField(upload_to='projects/covers/', null=True, blank=True)
    is_featured = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.title


class ProjectImage(models.Model):
    project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name='images')
    image = models.ImageField(upload_to='projects/gallery/')
    caption = models.CharField(max_length=200, blank=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f"{self.project.title} - Image {self.order}"


class Testimonial(models.Model):
    client_name = models.CharField(max_length=200)
    client_role = models.CharField(max_length=200, blank=True)
    location = models.CharField(max_length=200, blank=True)
    message = models.TextField()
    rating = models.PositiveSmallIntegerField(default=5)
    project = models.ForeignKey(Project, on_delete=models.SET_NULL, null=True, blank=True, related_name='testimonials')
    avatar = models.ImageField(upload_to='testimonials/', null=True, blank=True)
    is_featured = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.client_name} - {self.rating}★"


class BlogPost(models.Model):
    TAG_CHOICES = [
        ('design-tips', 'Design Tips'),
        ('trends', 'Trends'),
        ('before-after', 'Before & After'),
        ('inspiration', 'Inspiration'),
        ('materials', 'Materials & Finishes'),
    ]
    title = models.CharField(max_length=300)
    slug = models.SlugField(unique=True)
    excerpt = models.TextField(max_length=500)
    content = models.TextField()
    tag = models.CharField(max_length=50, choices=TAG_CHOICES, default='design-tips')
    cover_image = models.ImageField(upload_to='blog/', null=True, blank=True)
    author = models.CharField(max_length=200, default='My Website Design Team')
    read_time_minutes = models.PositiveIntegerField(default=5)
    is_published = models.BooleanField(default=True)
    published_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-published_at']

    def __str__(self):
        return self.title


class Enquiry(models.Model):
    STATUS_CHOICES = [
        ('new', 'New'),
        ('contacted', 'Contacted'),
        ('in_progress', 'In Progress'),
        ('completed', 'Completed'),
        ('closed', 'Closed'),
    ]
    BUDGET_CHOICES = [
        ('under_5l', 'Under ₹5 Lakhs'),
        ('5l_10l', '₹5 – 10 Lakhs'),
        ('10l_25l', '₹10 – 25 Lakhs'),
        ('above_25l', 'Above ₹25 Lakhs'),
    ]
    name = models.CharField(max_length=200)
    email = models.EmailField()
    phone = models.CharField(max_length=20)
    message = models.TextField()
    project_type = models.CharField(max_length=100, blank=True)
    budget_range = models.CharField(max_length=50, choices=BUDGET_CHOICES, blank=True)
    location = models.CharField(max_length=200, blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='new')
    submitted_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-submitted_at']
        verbose_name_plural = 'Enquiries'

    def __str__(self):
        return f"{self.name} - {self.email} ({self.status})"
