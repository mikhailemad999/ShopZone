from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.db.models import Sum, Count, F
from django.db.models.functions import TruncMonth, TruncDay
from django.utils import timezone
from datetime import timedelta
from store.models import Order, OrderItem, Product, Category
from store.permissions import IsAdminUser


class SalesSummaryView(APIView):
    permission_classes = [IsAuthenticated, IsAdminUser]

    def get(self, request):
        now = timezone.now()
        thirty_days_ago = now - timedelta(days=30)
        seven_days_ago = now - timedelta(days=7)

        total_revenue = Order.objects.exclude(status='cancelled').aggregate(
            total=Sum('total_price')
        )['total'] or 0

        monthly_revenue = Order.objects.filter(
            created_at__gte=thirty_days_ago
        ).exclude(status='cancelled').aggregate(
            total=Sum('total_price')
        )['total'] or 0

        weekly_revenue = Order.objects.filter(
            created_at__gte=seven_days_ago
        ).exclude(status='cancelled').aggregate(
            total=Sum('total_price')
        )['total'] or 0

        total_orders = Order.objects.count()
        pending_orders = Order.objects.filter(status='pending').count()
        delivered_orders = Order.objects.filter(status='delivered').count()
        cancelled_orders = Order.objects.filter(status='cancelled').count()

        total_products = Product.objects.filter(is_active=True).count()
        low_stock = Product.objects.filter(is_active=True, stock__lte=5).count()
        out_of_stock = Product.objects.filter(is_active=True, stock=0).count()

        return Response({
            'revenue': {
                'total': float(total_revenue),
                'monthly': float(monthly_revenue),
                'weekly': float(weekly_revenue),
            },
            'orders': {
                'total': total_orders,
                'pending': pending_orders,
                'delivered': delivered_orders,
                'cancelled': cancelled_orders,
            },
            'products': {
                'total': total_products,
                'low_stock': low_stock,
                'out_of_stock': out_of_stock,
            }
        })


class SalesChartView(APIView):
    permission_classes = [IsAuthenticated, IsAdminUser]

    def get(self, request):
        period = request.query_params.get('period', 'monthly')
        now = timezone.now()

        if period == 'daily':
            start = now - timedelta(days=30)
            qs = Order.objects.filter(
                created_at__gte=start
            ).exclude(status='cancelled').annotate(
                period=TruncDay('created_at')
            )
        else:
            start = now - timedelta(days=365)
            qs = Order.objects.filter(
                created_at__gte=start
            ).exclude(status='cancelled').annotate(
                period=TruncMonth('created_at')
            )

        data = qs.values('period').annotate(
            revenue=Sum('total_price'),
            count=Count('id')
        ).order_by('period')

        return Response([{
            'period': item['period'].strftime('%Y-%m-%d' if period == 'daily' else '%Y-%m'),
            'revenue': float(item['revenue']),
            'orders': item['count'],
        } for item in data])


class TopProductsView(APIView):
    permission_classes = [IsAuthenticated, IsAdminUser]

    def get(self, request):
        top = OrderItem.objects.values(
            'product_id', 'product_name'
        ).annotate(
            total_sold=Sum('quantity'),
            total_revenue=Sum(F('price') * F('quantity'))
        ).order_by('-total_sold')[:10]

        return Response([{
            'product_id': item['product_id'],
            'product_name': item['product_name'],
            'total_sold': item['total_sold'],
            'total_revenue': float(item['total_revenue']),
        } for item in top])


class CategoryStatsView(APIView):
    permission_classes = [IsAuthenticated, IsAdminUser]

    def get(self, request):
        stats = Category.objects.annotate(
            product_count=Count('products', distinct=True),
        ).values('id', 'name', 'product_count')

        return Response(list(stats))
