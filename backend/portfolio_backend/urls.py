from django.conf import settings
from django.contrib import admin
from django.urls import include, path, re_path
from django.views.generic import TemplateView
from django.views.static import serve

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('api.urls')),
]

if settings.FRONTEND_DIST_DIR.exists():
    urlpatterns += [
        re_path(
            r'^assets/(?P<path>.*)$',
            serve,
            {'document_root': settings.FRONTEND_DIST_DIR / 'assets'},
        ),
        re_path(
            r'^(?!admin/|api/).*$',
            TemplateView.as_view(template_name='index.html'),
        ),
    ]
