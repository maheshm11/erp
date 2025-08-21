from rest_framework import generics
from .models import Product, Stock, Order
from .serializers import ProductSerializer, StockSerializer, OrderSerializer
from rest_framework.response import Response
from rest_framework import status

# Product Views
class ProductListCreateView(generics.ListCreateAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer

# Order Views
class OrderCreateView(generics.CreateAPIView):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer

class OrderListView(generics.ListAPIView):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer
