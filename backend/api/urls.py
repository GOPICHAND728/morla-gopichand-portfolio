from django.urls import path
from . import views

urlpatterns = [
    path('health/', views.health, name='api-health'),
    path('portfolio/', views.portfolio_summary, name='api-portfolio'),
    path('contact/', views.contact_submit, name='api-contact'),
]
