from django.urls import path
from . import views

urlpatterns = [
    path('sales/', views.SalesSummaryView.as_view(), name='sales-summary'),
    path('sales/chart/', views.SalesChartView.as_view(), name='sales-chart'),
    path('products/top/', views.TopProductsView.as_view(), name='top-products'),
    path('categories/', views.CategoryStatsView.as_view(), name='category-stats'),
]
