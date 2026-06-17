from django.urls import path
from .views import product_list, product_create, product_update, product_delete, register
from .views import category_list, category_create, category_update, category_delete
from .views import hero_text_detail, hero_text_update, hero_text_delete
from .views import hero_image_list, hero_image_upload, hero_image_delete
from .views import cube_image_list, cube_image_upload, cube_image_delete, cube_scene_list, cube_scene_update
from .views import service_list, service_create, service_update, service_delete
from .views import contact_detail, contact_update
from . import views
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

urlpatterns = [
    path('register/', register),
    path('token/', TokenObtainPairView.as_view()),         
    path('token/refresh/', TokenRefreshView.as_view()),  
    #Product  
    path('products/', product_list),
    path('products/create/', views.product_create, name='product-create'),
    path('products/update/<uuid:pk>/', product_update),
    path('products/delete/<uuid:pk>/', product_delete),
    #Category
    path('categories/', category_list),
    path('categories/create/', category_create),
    path('categories/update/<int:pk>/', category_update),
    path('categories/delete/<int:pk>/', category_delete),
    #heroText
    path('hero-text/', hero_text_detail),
    path('hero-text/update/', hero_text_update),
    path('hero-text/delete/', hero_text_delete),
    # Hero Images
    path('hero/images/', hero_image_list),
    path('hero/images/upload/', hero_image_upload),
    path('hero/images/delete/<int:slot>/', hero_image_delete),
    # Cube
    path('cube/images/', cube_image_list),
    path('cube/images/upload/', cube_image_upload),
    path('cube/images/delete/<int:slot>/', cube_image_delete),
    path('cube/scenes/', cube_scene_list),
    path('cube/scenes/update/', cube_scene_update),
    # Services
    path('services/', service_list),
    path('services/create/', service_create),
    path('services/update/<int:pk>/', service_update),
    path('services/delete/<int:pk>/', service_delete),
    # Contact
    path('contact/', contact_detail),
    path('contact/update/', contact_update),
]