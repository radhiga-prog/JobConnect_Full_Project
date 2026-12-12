from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView

from .views import (
    LoginView,
    ProfileView,
    RegisterView,
    CompanyRegisterView,
)

urlpatterns = [
    path('register/', RegisterView.as_view(), name='account-register'),
    path('company/register/', CompanyRegisterView.as_view(), name='company-register'),
    path('login/', LoginView.as_view(), name='account-login'),
    path('profile/', ProfileView.as_view(), name='account-profile'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token-refresh'),
]
