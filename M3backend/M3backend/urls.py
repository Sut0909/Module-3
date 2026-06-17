from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from products.views import category_list   

urlpatterns = [
    path('admin/', admin.site.urls),  
    path('api/', include('products.urls')),   
]

urlpatterns += static(                      
    settings.MEDIA_URL,
    document_root=settings.MEDIA_ROOT
)